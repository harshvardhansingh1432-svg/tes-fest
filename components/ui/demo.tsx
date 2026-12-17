'use client'

import type { ReactNode } from 'react'
import { SplineScene } from '@/components/ui/splite'
import { Card } from '@/components/ui/card'
import { Spotlight } from '@/components/ui/spotlight'

export function SplineSceneBasic({ children, visual }: { children?: ReactNode; visual?: ReactNode } = {}) {
  return (
    <Card className="w-full md:min-h-[500px] bg-black/[0.96] relative overflow-hidden">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
      <div className="flex flex-col md:flex-row md:min-h-[500px]">
        <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
          {children ?? <>
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-b from-neutral-50 to-neutral-400">
              Interactive 3D
            </h1>
            <p className="mt-4 text-neutral-300 max-w-lg">
              Bring your UI to life with beautiful 3D scenes. Create immersive experiences
              that capture attention and enhance your design.
            </p>
          </>}
        </div>
        <div className="relative h-[360px] md:h-auto md:flex-1 min-w-0">
          {visual ?? <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />}
        </div>
      </div>
    </Card>
  )
}
