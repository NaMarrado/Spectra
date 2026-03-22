import type { ProjectFile, SerializedNode, SerializedEdge } from './project-schema'
import { PROJECT_VERSION } from './project-schema'

interface GraphData {
  nodes: { id: string; position: { x: number; y: number }; data: Record<string, unknown> }[]
  edges: { id: string; source: string; sourceHandle?: string | null; target: string; targetHandle?: string | null }[]
}

export function serializeGraph(graph: GraphData, name: string): string {
  const nodes: SerializedNode[] = graph.nodes.map((n) => ({
    id: n.id,
    typeId: n.data.typeId as string,
    position: n.position,
    paramValues: (n.data.paramValues as Record<string, unknown>) ?? {},
  }))

  const edges: SerializedEdge[] = graph.edges.map((e) => ({
    id: e.id,
    source: e.source,
    sourceHandle: e.sourceHandle ?? null,
    target: e.target,
    targetHandle: e.targetHandle ?? null,
  }))

  const project: ProjectFile = {
    version: PROJECT_VERSION,
    metadata: {
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    graph: { nodes, edges },
  }

  return JSON.stringify(project, null, 2)
}
