import { cn } from '@/lib/utils'

type SectionProps = {
  title?: string
  eyebrow?: string
  description?: string
  className?: string
  children: React.ReactNode
}

export function Section({
  title,
  eyebrow,
  description,
  className,
  children,
}: SectionProps) {
  return (
    <section className={cn('mx-auto max-w-5xl px-6 py-16', className)}>
      {(title || eyebrow) && (
        <div className="mb-10 max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-sm font-medium text-primary">{eyebrow}</p>
          )}
          {title && (
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  )
}
