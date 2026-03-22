export interface NodeInstance {
  id: string
  typeId: string
  position: { x: number; y: number }
  paramValues: Record<string, unknown>
}
