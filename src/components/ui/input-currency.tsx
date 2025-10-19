import { FC } from 'react'
import CurrencyInput, { CurrencyInputProps } from 'react-currency-input-field'
import { cn } from '@/lib/utils'

const CurrencyInputNumber: FC<CurrencyInputProps> = ({
  className,
  decimalsLimit = 2,
  groupSeparator = '.',
  decimalSeparator = ',',
  ...props
}) => {
  return (
    <CurrencyInput
      className={cn(
        'file:text-foreground placeholder:text-gray disabled:bg-accent disabled:text-muted-foreground relative h-9 w-full rounded-md border p-3 text-sm text-black shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] outline-none placeholder:font-medium focus:ring-1 focus:ring-black disabled:pointer-events-none disabled:border dark:text-white',
        className
      )}
      decimalsLimit={decimalsLimit}
      decimalSeparator={decimalSeparator}
      groupSeparator={groupSeparator}
      {...props}
    />
  )
}

export default CurrencyInputNumber
