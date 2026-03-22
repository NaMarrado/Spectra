import { useCallback, useMemo } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  type NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useGraphStore } from '../../../stores/graph-store'
import { useUIStore } from '../../../stores/ui-store'
import { useCanvasDrop } from '../hooks/use-canvas-drop'
import { BaseNode } from '../nodes/base-node'
import { GroupNode } from '../nodes/group-node'
import { useT } from '@spectra/i18n'

export function CanvasContainer() {
  const { t } = useT()
  const nodes = useGraphStore((s) => s.nodes)
  const edges = useGraphStore((s) => s.edges)
  const onNodesChange = useGraphStore((s) => s.onNodesChange)
  const onEdgesChange = useGraphStore((s) => s.onEdgesChange)
  const onConnect = useGraphStore((s) => s.onConnect)
  const setSelectedNode = useGraphStore((s) => s.setSelectedNode)
  const setZoom = useUIStore((s) => s.setZoom)
  const { onDragOver, onDrop } = useCanvasDrop()

  const nodeTypes: NodeTypes = useMemo(() => ({ spectraNode: BaseNode, groupNode: GroupNode }), [])

  const onNodeClick = useCallback((_: unknown, node: { id: string }) => {
    setSelectedNode(node.id)
  }, [setSelectedNode])

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [setSelectedNode])

  const isEmpty = nodes.length === 0

  return (
    <div className="relative w-full h-full" style={{ background: 'var(--bg-base)' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onMoveEnd={(_, viewport) => setZoom(viewport.zoom)}
        nodeTypes={nodeTypes}
        fitView={false}
        deleteKeyCode="Delete"
        selectionOnDrag
        selectionMode={1}
        multiSelectionKeyCode="Shift"
        proOptions={{ hideAttribution: true }}
        className="spectra-flow"
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="var(--canvas-dot)" />
      </ReactFlow>
      {isEmpty && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {t('canvas.empty')}
          </p>
        </div>
      )}
    </div>
  )
}
