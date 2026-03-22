import { useCallback, type DragEvent } from 'react'
import { useReactFlow } from '@xyflow/react'
import { useGraphStore } from '../../../stores/graph-store'
import { getNodeType } from '@spectra/node-registry'

let nodeIdCounter = 0

export function useCanvasDrop() {
  const { screenToFlowPosition } = useReactFlow()
  const addNode = useGraphStore((s) => s.addNode)

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault()
      const typeId = event.dataTransfer.getData('application/spectra-node-type')
      if (!typeId) return

      const typeDef = getNodeType(typeId)
      if (!typeDef) return

      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY })
      nodeIdCounter++

      addNode({
        id: `node-${nodeIdCounter}`,
        type: 'spectraNode',
        position,
        data: {
          typeId,
          paramValues: Object.fromEntries(typeDef.params.map((p) => [p.name, p.default])),
        },
        selected: false,
      })
    },
    [screenToFlowPosition, addNode]
  )

  return { onDragOver, onDrop }
}
