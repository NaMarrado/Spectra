import type { NodeCategory } from './categories'
import type { PortDefinition } from './port'
import type { ParamDefinition } from './param'

export interface NodeTypeDefinition {
  id: string
  name: string
  category: NodeCategory
  icon: string
  inputs: PortDefinition[]
  outputs: PortDefinition[]
  params: ParamDefinition[]
  python_handler: string
  tags?: string[]
}
