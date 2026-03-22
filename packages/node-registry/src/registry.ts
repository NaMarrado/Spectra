import type { NodeTypeDefinition, NodeCategory } from '@spectra/graph-engine'

const registry = new Map<string, NodeTypeDefinition>()

export function registerNodeType(def: NodeTypeDefinition) {
  registry.set(def.id, def)
}

export function getNodeType(id: string): NodeTypeDefinition | undefined {
  return registry.get(id)
}

export function getAllNodeTypes(): NodeTypeDefinition[] {
  return Array.from(registry.values())
}

export function getNodeTypesByCategory(category: NodeCategory): NodeTypeDefinition[] {
  return getAllNodeTypes().filter((n) => n.category === category)
}
