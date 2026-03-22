import type { NodeProps } from '@xyflow/react'
import { NodeHeader } from './node-header'
import { NodePort } from './node-port'
import { getNodeType } from '@spectra/node-registry'
import { CATEGORY_COLORS } from '@spectra/graph-engine'
import { useGraphStore } from '../../../stores/graph-store'
import { useT } from '@spectra/i18n'

export function BaseNode({ id, data, selected }: NodeProps) {
  const typeDef = getNodeType(data.typeId as string)
  const setSelectedNode = useGraphStore((s) => s.setSelectedNode)
  const { t } = useT()

  if (!typeDef) return null

  const color = CATEGORY_COLORS[typeDef.category]
  const translatedName = t(`node.${typeDef.id}`) !== `node.${typeDef.id}` ? t(`node.${typeDef.id}`) : typeDef.name
  const description = t(`node.${typeDef.id}.desc`) !== `node.${typeDef.id}.desc` ? t(`node.${typeDef.id}.desc`) : undefined

  return (
    <div
      className="min-w-[190px] rounded-md"
      style={{
        background: 'var(--bg-raised)',
        border: `2px solid ${selected ? color : 'var(--border-strong)'}`,
        boxShadow: selected
          ? `0 0 16px color-mix(in srgb, ${color} 30%, transparent), 0 4px 20px rgba(0,0,0,0.5)`
          : '0 4px 16px rgba(0,0,0,0.4)',
        overflow: 'visible',
      }}
      onClick={() => setSelectedNode(id)}
    >
      <NodeHeader name={translatedName} icon={typeDef.icon} color={color} description={description} />

      <div className="py-1.5">
        {typeDef.inputs.map((input) => (
          <NodePort key={input.name} nodeId={id} type="target" id={input.name} label={input.label} color={color} />
        ))}
        {typeDef.outputs.map((output) => (
          <NodePort key={output.name} nodeId={id} type="source" id={output.name} label={output.label} color={color} />
        ))}
      </div>
    </div>
  )
}
