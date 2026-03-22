import type { NodeTypeDefinition } from '../model/node-type'
import type { ExecutionPlan, ExecutionStep } from './execution-plan'
import { topologicalSort } from './topological-sort'

interface PlanNode {
  id: string
  data: { typeId: string; paramValues?: Record<string, unknown> }
}

interface PlanEdge {
  source: string
  sourceHandle: string | null
  target: string
  targetHandle: string | null
}

export function buildExecutionPlan(
  nodes: PlanNode[],
  edges: PlanEdge[],
  getNodeType: (id: string) => NodeTypeDefinition | undefined
): ExecutionPlan {
  const sortedIds = topologicalSort(
    nodes.map((n) => ({ id: n.id })),
    edges.map((e) => ({ source: e.source, target: e.target }))
  )

  const steps: ExecutionStep[] = []

  for (const nodeId of sortedIds) {
    const node = nodes.find((n) => n.id === nodeId)
    if (!node) continue

    const typeDef = getNodeType(node.data.typeId)
    if (!typeDef) continue

    const inputMappings = edges
      .filter((e) => e.target === nodeId)
      .map((e) => ({
        portName: e.targetHandle ?? '',
        sourceNodeId: e.source,
        sourcePortName: e.sourceHandle ?? '',
      }))

    steps.push({
      nodeId,
      handler: `optics.handlers.${node.data.typeId.split('.').pop()}`,
      params: node.data.paramValues ?? {},
      inputMappings,
    })
  }

  return { steps }
}
