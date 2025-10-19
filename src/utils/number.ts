import { formatValue } from 'react-currency-input-field'

export const getNumber = (value?: string | number): number => {
  return value ? Number(`${value}`.replace(/,/g, '')) : 0
}

export const formatCurrencyVi = (num?: number, suffix = '') => {
  if (!num && num !== 0) {
    return ''
  }
  return formatValue({
    value: `${num}`,
    groupSeparator: ',',
    decimalSeparator: '.',
    suffix,
  })
}
