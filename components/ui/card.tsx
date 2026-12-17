import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Card({className, ...props}: ComponentProps<'div'>) {
  return <div data-slot="card" className={cn(
    'rounded-3xl border border-solid border-white/15 bg-card text-card-foreground',
    className
  )} {...props} />
}
