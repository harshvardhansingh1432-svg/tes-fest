import { useId } from 'react'
import { cn } from '@/lib/utils'

export function Spotlight({className, fill = 'white'}: {className?: string; fill?: string}) {
  const id = useId()
  return (
    <svg className={cn('beam pointer-events-none absolute', className)}
      aria-hidden="true" viewBox="0 0 900 740" preserveAspectRatio="none">
      <defs>
        <radialGradient id={id}>
          <stop stopColor={fill} stopOpacity=".22" />
          <stop offset=".48" stopColor={fill} stopOpacity=".09" />
          <stop offset="1" stopColor={fill} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="425" cy="258" rx="520" ry="135" transform="rotate(38 425 258)"
        fill={'url(#' + id + ')'} stroke="none" />
    </svg>
  )
}
