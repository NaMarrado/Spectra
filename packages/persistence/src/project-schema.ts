export const PROJECT_VERSION = 1

export interface ProjectFile {
  version: number
  metadata: {
    name: string
    createdAt: string
    updatedAt: string
  }
  graph: {
    nodes: SerializedNode[]
    edges: SerializedEdge[]
  }
}

export interface SerializedNode {
  id: string
  typeId: string
  position: { x: number; y: number }
  paramValues: Record<string, unknown>
}

export interface SerializedEdge {
  id: string
  source: string
  sourceHandle: string | null
  target: string
  targetHandle: string | null
}
