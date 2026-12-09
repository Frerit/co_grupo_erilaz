'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import type { ShaderSource } from 'vgpu'
import {
  getGpuStatus,
  mountLayer,
  subscribeGpu,
  type LayerState,
  type UniformValues,
} from '@/lib/gpu-stage'

interface Props {
  shader: ShaderSource
  /** Latest extra uniform values; read every frame through a ref. */
  uniforms?: UniformValues | ((state: LayerState) => UniformValues)
  className?: string
  dpr?: readonly [number, number]
  label?: string
}

/** A canvas rendered by a vgpu effect, with a CSS fallback when WebGPU is missing. */
export default function GpuCanvas({ shader, uniforms, className = '', dpr, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const uniformsRef = useRef(uniforms)
  uniformsRef.current = uniforms
  const status = useGpuStatus()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const read = (state: LayerState): UniformValues => {
      const u = uniformsRef.current
      return typeof u === 'function' ? u(state) : (u ?? {})
    }
    return mountLayer(canvas, {
      shader,
      dpr,
      uniforms: read,
      initial: read({ time: 0, aspect: 1, pointer: [0.5, 0.5] }),
    })
    // The shader and dpr are fixed for the lifetime of a canvas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={`gpu-fallback ${className}`} aria-hidden={label ? undefined : true}>
      <canvas
        ref={canvasRef}
        role={label ? 'img' : undefined}
        aria-label={label}
        className={`block h-full w-full transition-opacity duration-700 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

export function useGpuStatus() {
  return useSyncExternalStore(subscribeGpu, getGpuStatus, () => 'pending' as const)
}
