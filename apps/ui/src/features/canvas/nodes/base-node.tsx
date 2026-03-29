import React, { useMemo } from 'react'
import type { NodeProps } from '@xyflow/react'
import { NodeHeader } from './node-header'
import { NodePort } from './node-port'
import { NodeDataPreview } from './node-data-preview'
import { NodeTerminal } from './node-terminal'
import { getNodeType } from '@spectra/node-registry'
import { CATEGORY_COLORS } from '@spectra/graph-engine'
import { useGraphStore } from '../../../stores/graph-store'
import { useT } from '@spectra/i18n'

export const BaseNode = React.memo(function BaseNode({ id, data, selected }: NodeProps) {
  const typeDef = getNodeType(data.typeId as string)
  const setSelectedNode = useGraphStore((s) => s.setSelectedNode)
  const edges = useGraphStore((s) => s.edges)
  const { t } = useT()

  const hasDynamicInputs = typeDef ? typeDef.inputs.length === 1 && typeDef.inputs[0].name === 'in_1' : false

  const dynamicInputs = useMemo(() => {
    if (!typeDef || !hasDynamicInputs) return typeDef?.inputs ?? []

    const basePort = typeDef.inputs[0]
    const connectedInputs = edges.filter((e) => e.target === id).map((e) => e.targetHandle)
    const maxIndex = connectedInputs.reduce((max, handle) => {
      const match = handle?.match(/in_(\d+)/)
      return match ? Math.max(max, parseInt(match[1])) : max
    }, 0)

    const count = Math.max(1, maxIndex + 1)
    return Array.from({ length: count }, (_, i) => ({
      name: `in_${i + 1}`,
      type: basePort.type,
      label: `${t('common.input')} ${i + 1}`,
      required: false,
    }))
  }, [hasDynamicInputs, typeDef, edges, id, t])

  if (!typeDef) return null

  const color = CATEGORY_COLORS[typeDef.category]
  const translatedName = t(`node.${typeDef.id}`) !== `node.${typeDef.id}` ? t(`node.${typeDef.id}`) : typeDef.name
  const description = t(`node.${typeDef.id}.desc`) !== `node.${typeDef.id}.desc` ? t(`node.${typeDef.id}.desc`) : undefined

  return (
    <div
      className="min-w-[190px] rounded-md"
      style={{
        background: 'var(--bg-raised)',
        border: `2px solid ${selected ? color : 'transparent'}`,
        boxShadow: selected
          ? `0 0 16px color-mix(in srgb, ${color} 30%, transparent), 0 4px 20px rgba(0,0,0,0.5)`
          : '0 2px 8px rgba(0,0,0,0.3)',
        overflow: 'visible',
      }}
      onClick={() => setSelectedNode(id)}
    >
      <NodeHeader name={translatedName} icon={typeDef.icon} color={color} description={description} />

      <div className="py-1.5">
        {dynamicInputs.map((input) => (
          <NodePort key={input.name} nodeId={id} type="target" id={input.name} label={input.label} color={color} />
        ))}
        {typeDef.outputs.map((output) => (
          <NodePort key={output.name} nodeId={id} type="source" id={output.name} label={output.label} color={color} />
        ))}
      </div>
      <NodeDataPreview nodeId={id} paramValues={data.paramValues as Record<string, unknown>} />
      <NodeTerminal nodeId={id} />
    </div>
  )
})
