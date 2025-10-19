import { useState } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import Loading from '@/components/shared/loading'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
        destructive:
          'bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
        ghost:
          'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

function Button({
  className,
  variant = 'default',
  size,
  asChild = false,
  loading = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    loading?: boolean
  }) {
  const [asyncLoading, setAsyncLoading] = useState(false)
  const Comp = asChild ? Slot : 'button'

  async function _onClick(ev: React.MouseEvent<HTMLButtonElement>) {
    if (!props.onClick) return
    if (props.onClick.constructor.name === 'AsyncFunction') {
      try {
        setAsyncLoading(true)
        await props.onClick(ev)
      } catch (err) {
        throw new Error(err as any)
      } finally {
        setAsyncLoading(false)
      }
    } else {
      props.onClick(ev)
    }
  }
  const _loading = asyncLoading || loading
  const _disabled = props.disabled || _loading

  return (
    <Comp
      data-slot='button'
      {...props}
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={_disabled}
      onClick={_onClick}
    >
      {_loading ? (
        <Loading
          className={
            variant === 'default' || variant === 'destructive'
              ? 'text-white'
              : 'text-primary'
          }
        />
      ) : (
        props.children
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
