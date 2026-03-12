import { cn } from '@/lib/cn'

type TagProps = {
  label: string
  variant?: 'featured' | 'default'
  className?: string
}

export function Tag({ label, variant = 'default', className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[0.12em]',
        variant === 'featured'
          ? 'border-vc-ocre bg-vc-ocre text-vc-bg'
          : 'border-vc-border bg-vc-surface text-vc-ink-soft',
        className,
      )}
    >
      {label}
    </span>
  )
}
