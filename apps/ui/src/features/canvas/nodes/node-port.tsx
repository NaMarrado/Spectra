import { Handle, Position } from '@xyflow/react'
import { useGraphStore } from '../../../stores/graph-store'
import { useT } from '@spectra/i18n'

interface NodePortProps {
  nodeId: string
  type: 'source' | 'target'
  id: string
  label: string
  color: string
}

export function NodePort({ nodeId, type, id, label, color }: NodePortProps) {
  const isInput = type === 'target'
  const edges = useGraphStore((s) => s.edges)
  const { t } = useT()
  const translatedLabel = t(`port.${id}`) !== `port.${id}` ? t(`port.${id}`) : label

  const isConnected = edges.some((e) =>
    isInput
      ? e.target === nodeId && e.targetHandle === id
      : e.source === nodeId && e.sourceHandle === id
  )

  return (
    <div
      className="relative flex items-center py-[5px]"
      style={{
        paddingLeft: isInput ? 20 : 14,
        paddingRight: isInput ? 14 : 20,
        justifyContent: isInput ? 'flex-start' : 'flex-end',
      }}
    >
      <Handle
        type={type}
        position={isInput ? Position.Left : Position.Right}
        id={id}
        style={{
          width: 14,
          height: 14,
          borderRadius: '50%',
          border: `2.5px solid ${color}`,
          background: isConnected ? color : 'var(--bg-raised)',
        }}
      />
      <span className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>{translatedLabel}</span>
    </div>
  )
}
