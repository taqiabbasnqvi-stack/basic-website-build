import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type CtaBannerProps = {
  title: string
  description: string
  label: string
  href: string
}

export function CtaBanner({ title, description, label, href }: CtaBannerProps) {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-20">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center sm:p-10">
        <div className="max-w-lg">
          <h2 className="font-heading text-2xl font-semibold text-balance">
            {title}
          </h2>
          <p className="mt-2 leading-relaxed opacity-90">{description}</p>
        </div>
        <Link
          href={href}
          className={cn(
            buttonVariants({ variant: 'secondary' }),
            'h-11 px-5 text-base',
          )}
        >
          {label}
        </Link>
      </div>
    </div>
  )
}
