import type { PortDataType } from './data-types'

export interface PortDefinition {
  name: string
  type: PortDataType
  label: string
  required: boolean
}
