export interface ExecutionStep {
  nodeId: string
  handler: string
  params: Record<string, unknown>
  inputMappings: { portName: string; sourceNodeId: string; sourcePortName: string }[]
}

export interface ExecutionPlan {
  steps: ExecutionStep[]
}
