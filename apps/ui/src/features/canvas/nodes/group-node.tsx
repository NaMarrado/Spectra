import type { NodeProps } from '@xyflow/react'
import { NodePort } from './node-port'
import { useGraphStore } from '../../../stores/graph-store'
import type { GroupDefinition } from '@spectra/graph-engine'

export function GroupNode({ id, data, selected }: NodeProps) {
  const setSelectedNode = useGraphStore((s) => s.setSelectedNode)
  const group = data.group as GroupDefinition
  if (!group) return null

  const color = '#06b6d4'

  return (
    <div
      className="min-w-[190px] rounded-md"
      style={{
        background: 'var(--bg-raised)',
        border: selected ? `2px dashed ${color}` : '1px dashed var(--border-strong)',
        boxShadow: selected
          ? `0 0 16px rgba(6,182,212,0.3), 0 4px 20px rgba(0,0,0,0.5)`
          : '0 4px 16px rgba(0,0,0,0.4)',
        overflow: 'visible',
      }}
      onClick={() => setSelectedNode(id)}
    >
      <div
        className="flex items-center gap-2 px-3.5 py-2 text-[13px] font-semibold"
        style={{
          background: color,
          color: '#fff',
          textShadow: '0 1px 2px rgba(0,0,0,0.4)',
          borderRadius: '4px 4px 0 0',
        }}
      >
        <span className="text-sm opacity-80">{'\u2630'}</span>
        {group.name}
        <span className="ml-auto text-[10px] opacity-60">{group.innerNodes.length}N</span>
      </div>
      <div className="py-1.5">
        {group.exposedInputs.map((input) => (
          <NodePort key={input.portName} nodeId={id} type="target" id={input.portName} label={input.label} color={color} />
        ))}
        {group.exposedOutputs.map((output) => (
          <NodePort key={output.portName} nodeId={id} type="source" id={output.portName} label={output.label} color={color} />
        ))}
      </div>
    </div>
  )
}
