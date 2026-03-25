import { useCallback, useMemo, useState, useRef } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  useReactFlow,
  type NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useGraphStore } from '../../../stores/graph-store'
import { useUIStore } from '../../../stores/ui-store'
import { useCanvasDrop } from '../hooks/use-canvas-drop'
import { BaseNode } from '../nodes/base-node'
import { GroupNode } from '../nodes/group-node'
import { CommentNode } from '../nodes/comment-node'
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
  const { screenToFlowPosition } = useReactFlow()

  const nodeTypes: NodeTypes = useMemo(() => ({ spectraNode: BaseNode, groupNode: GroupNode, commentNode: CommentNode }), [])

  const [selBox, setSelBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null)
  const selStart = useRef<{ x: number; y: number } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const onNodeClick = useCallback((_: unknown, node: { id: string }) => {
    setSelectedNode(node.id)
  }, [setSelectedNode])

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [setSelectedNode])

  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
  }, [])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 2) return
    e.preventDefault()
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    selStart.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    setSelBox({ x: e.clientX - rect.left, y: e.clientY - rect.top, w: 0, h: 0 })
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!selStart.current) return
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const cx = Math.max(0, Math.min(rect.width, e.clientX - rect.left))
    const cy = Math.max(0, Math.min(rect.height, e.clientY - rect.top))
    setSelBox({
      x: Math.min(selStart.current.x, cx),
      y: Math.min(selStart.current.y, cy),
      w: Math.abs(cx - selStart.current.x),
      h: Math.abs(cy - selStart.current.y),
    })
  }, [])

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    if (!selStart.current || !selBox || e.button !== 2) return
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return

    if (selBox.w > 5 && selBox.h > 5) {
      const topLeft = screenToFlowPosition({ x: selBox.x + rect.left, y: selBox.y + rect.top })
      const bottomRight = screenToFlowPosition({ x: selBox.x + selBox.w + rect.left, y: selBox.y + selBox.h + rect.top })

      const store = useGraphStore.getState()
      const selectedIds = store.nodes
        .filter((n) =>
          n.position.x >= topLeft.x && n.position.x <= bottomRight.x &&
          n.position.y >= topLeft.y && n.position.y <= bottomRight.y
        )
        .map((n) => n.id)

      if (selectedIds.length > 0) {
        onNodesChange(
          store.nodes.map((n) => ({
            id: n.id,
            type: 'select' as const,
            selected: selectedIds.includes(n.id),
          }))
        )
      }
    }

    selStart.current = null
    setSelBox(null)
  }, [selBox, screenToFlowPosition, onNodesChange])

  const isEmpty = nodes.length === 0

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full"
      style={{ background: 'var(--bg-base)' }}
      onContextMenu={handleContextMenu}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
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
        panOnDrag={[0, 1]}
        selectionOnDrag={false}
        multiSelectionKeyCode="Shift"
        onlyRenderVisibleElements
        proOptions={{ hideAttribution: true }}
        className="spectra-flow"
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="var(--canvas-dot)" />
      </ReactFlow>
      {selBox && selBox.w > 2 && selBox.h > 2 && (
        <div
          className="absolute pointer-events-none rounded"
          style={{
            left: selBox.x,
            top: selBox.y,
            width: selBox.w,
            height: selBox.h,
            border: '1.5px dashed var(--node-solver)',
            background: 'rgba(59, 130, 246, 0.08)',
            zIndex: 50,
          }}
        />
      )}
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
