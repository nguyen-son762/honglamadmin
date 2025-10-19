import camelCase from 'lodash.camelcase'
import snakeCase from 'lodash.snakecase'

export const isArray = (d: unknown) => Array.isArray(d)

export const isObject = (d: unknown) =>
  d === Object(d) && !isArray(d) && typeof d !== 'function'

// convert object keys to camelCase
export const toCamel = function (d: any): any {
  if (isObject(d)) {
    const o: Record<string, unknown> = {}
    Object.keys(d).forEach((k) => {
      o[camelCase(k)] = toCamel(d[k])
    })

    return o
  }
  if (isArray(d)) {
    return d.map((o: unknown) => toCamel(o))
  }

  return d
}

// convert object keys to snake_case
export const toSnakeCase = function (d: any, filter = false): any {
  if (isObject(d)) {
    const o: Record<string, unknown> = {}
    Object.keys(d).forEach((k) => {
      o[snakeCase(k)] = toSnakeCase(d[k], filter)
    })

    return o
  }
  if (isArray(d)) {
    return d.map((o: unknown) => toSnakeCase(o, filter))
  }
  if (filter && d === '') {
    return null
  }
  return d
}
