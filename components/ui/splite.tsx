'use client'

import { Suspense, lazy } from 'react'
import type { Application } from '@splinetool/runtime'

const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
  onLoad?: (app: Application) => void
}

export function SplineScene({ scene, className, onLoad }: SplineSceneProps) {
  return (
    <Suspense fallback={
      <div className="w-full h-full flex items-center justify-center" role="status" aria-label="Loading 3D scene">
        <span className="loader"></span>
      </div>
    }>
      <Spline scene={scene} className={className} wasmPath="/spline" htmlContentMode="none" onLoad={onLoad} />
    </Suspense>
  )
}
