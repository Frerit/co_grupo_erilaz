'use client'

import GpuCanvas from './GpuCanvas'
import backdropShader from '@/shaders/backdrop.wgsl'

/** Fixed full-viewport vgpu surface behind the whole page. */
export default function Backdrop() {
  return (
    <GpuCanvas
      shader={backdropShader}
      className="pointer-events-none fixed inset-0 z-0 h-[100lvh] w-full"
      uniforms={() => ({
        scroll: window.scrollY / Math.max(window.innerHeight, 1),
        wide: window.innerWidth >= 1024 ? 1 : 0,
      })}
    />
  )
}
