import type { NodeInstance } from './node'
import type { GraphEdge } from './edge'

export interface Graph {
  nodes: NodeInstance[]
  edges: GraphEdge[]
}
