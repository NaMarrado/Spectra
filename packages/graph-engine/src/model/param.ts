export type ParamType = 'number' | 'range' | 'select' | 'boolean' | 'text'

export interface ParamDefinition {
  name: string
  label: string
  type: ParamType
  default: unknown
  min?: number
  max?: number
  step?: number
  options?: { label: string; value: string }[]
}
