import type { ProjectFile } from './project-schema'
import { getNodeType } from '@spectra/node-registry'
import { CATEGORY_COLORS } from '@spectra/graph-engine'

export function deserializeGraph(json: string) {
  const project: ProjectFile = JSON.parse(json)

  if (!project.version || !project.graph) {
    throw new Error('Invalid project file')
  }

  const nodes = project.graph.nodes.map((n) => ({
    id: n.id,
    type: 'spectraNode',
    position: n.position,
    data: { typeId: n.typeId, paramValues: n.paramValues },
    selected: false,
  }))

  const edges = project.graph.edges.map((e) => {
    const sourceNode = project.graph.nodes.find((n) => n.id === e.source)
    const typeDef = sourceNode ? getNodeType(sourceNode.typeId) : undefined
    const color = typeDef ? CATEGORY_COLORS[typeDef.category] : 'var(--text-muted)'

    return {
      id: e.id,
      source: e.source,
      sourceHandle: e.sourceHandle,
      target: e.target,
      targetHandle: e.targetHandle,
      type: 'smoothstep',
      style: { stroke: color, strokeWidth: 2.5 },
    }
  })

  return { nodes, edges, metadata: project.metadata }
}
