export interface ExposedPort {
  portName: string
  innerNodeId: string
  innerPortName: string
  type: string
  label: string
}

export interface GroupDefinition {
  id: string
  name: string
  innerNodes: { id: string; typeId: string; position: { x: number; y: number }; paramValues: Record<string, unknown> }[]
  innerEdges: { id: string; source: string; sourceHandle: string | null; target: string; targetHandle: string | null }[]
  exposedInputs: ExposedPort[]
  exposedOutputs: ExposedPort[]
}
