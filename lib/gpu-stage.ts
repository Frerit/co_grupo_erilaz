import { clock, effect, frameLoop, init, surface } from 'vgpu'
import type { Effect, Gpu, ShaderSource, Surface } from 'vgpu'

/**
 * One WebGPU device and one frame loop for the whole page.
 * Every <GpuCanvas> registers a layer; off-screen layers are skipped.
 */

export type UniformValues = Record<string, number | readonly number[]>

export interface LayerState {
  /** Pointer position relative to the canvas, 0..1, top-left origin. */
  pointer: readonly [number, number]
  aspect: number
  time: number
}

interface Layer {
  canvas: HTMLCanvasElement
  surface: Surface
  effect: Effect
  visible: boolean
  active: boolean
  uniforms?: (state: LayerState) => UniformValues
}

export type GpuStatus = 'pending' | 'ready' | 'unsupported'

let gpuPromise: Promise<Gpu | null> | null = null
let status: GpuStatus = 'pending'
const layers = new Map<HTMLCanvasElement, Layer>()
const listeners = new Set<() => void>()
const pointer = { x: -1, y: -1 }
let reducedMotion = false

function emit() {
  listeners.forEach((l) => l())
}

export function subscribeGpu(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getGpuStatus(): GpuStatus {
  return status
}

function boot(): Promise<Gpu | null> {
  if (gpuPromise) return gpuPromise
  gpuPromise = (async () => {
    if (typeof navigator === 'undefined' || !('gpu' in navigator)) {
      status = 'unsupported'
      emit()
      return null
    }
    try {
      const gpu = await init({ powerPreference: 'high-performance', label: 'erilaz' })
      window.addEventListener(
        'pointermove',
        (e) => {
          pointer.x = e.clientX
          pointer.y = e.clientY
        },
        { passive: true },
      )
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
      reducedMotion = mq.matches
      mq.addEventListener('change', (e) => (reducedMotion = e.matches))

      const time = clock(gpu)
      let frozen = 0

      frameLoop(gpu, (frame) => {
        // Reduced motion: keep rendering (resizes, state changes) on a frozen clock.
        const t = reducedMotion ? frozen : (frozen = time.time)

        layers.forEach((layer) => {
          if (!layer.active || !layer.visible) return
          const rect = layer.canvas.getBoundingClientRect()
          if (rect.width < 2 || rect.height < 2) return
          const state: LayerState = {
            time: t,
            aspect: rect.width / rect.height,
            pointer:
              pointer.x < 0
                ? [0.5, 0.5]
                : [(pointer.x - rect.left) / rect.width, (pointer.y - rect.top) / rect.height],
          }
          layer.effect.set({
            params: {
              time: state.time,
              aspect: state.aspect,
              pointer: state.pointer,
              ...(layer.uniforms ? layer.uniforms(state) : {}),
            },
          })
          frame.pass(layer.surface, layer.effect)
        })
      })

      status = 'ready'
      emit()
      return gpu
    } catch (err) {
      console.warn('[erilaz] WebGPU unavailable, using static fallback', err)
      status = 'unsupported'
      emit()
      return null
    }
  })()
  return gpuPromise
}

export interface MountOptions {
  shader: ShaderSource
  /** Extra fields of the shader's `params` struct, evaluated every frame. */
  uniforms?: (state: LayerState) => UniformValues
  /** Initial values for the extra fields (every struct field needs one). */
  initial?: UniformValues
  dpr?: readonly [number, number]
}

/** Attach a shader to a canvas. Returns a cleanup function. */
export function mountLayer(canvas: HTMLCanvasElement, options: MountOptions): () => void {
  let cancelled = false
  let observer: IntersectionObserver | undefined

  void boot().then((gpu) => {
    if (!gpu || cancelled) return
    // Surfaces and effects are cached per canvas so React strict-mode remounts are free.
    let layer = layers.get(canvas)
    if (!layer) {
      const s = surface(gpu, canvas, { dpr: options.dpr ?? [1, 1.5] })
      const fx = effect(gpu, options.shader, {
        set: {
          params: { time: 0, aspect: 1, pointer: [0.5, 0.5], ...options.initial },
        },
      })
      layer = { canvas, surface: s, effect: fx, visible: true, active: true }
      layers.set(canvas, layer)
    }
    layer.active = true
    layer.uniforms = options.uniforms
    const current = layer
    observer = new IntersectionObserver(
      ([entry]) => {
        current.visible = entry.isIntersecting
      },
      { rootMargin: '120px' },
    )
    observer.observe(canvas)
    canvas.dataset.gpu = 'on'
  })

  return () => {
    cancelled = true
    observer?.disconnect()
    const layer = layers.get(canvas)
    if (layer) layer.active = false
  }
}
