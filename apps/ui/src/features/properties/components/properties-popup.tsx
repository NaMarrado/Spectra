import { useT } from '@spectra/i18n'
import { useGraphStore } from '../../../stores/graph-store'
import { getNodeType } from '@spectra/node-registry'
import { PropertyHeader } from './property-header'
import { PropertyGroup } from './property-group'
import { PropertyRow } from './property-row'

export function PropertiesPopup() {
  const { t } = useT()
  const selectedNodeId = useGraphStore((s) => s.selectedNodeId)
  const nodes = useGraphStore((s) => s.nodes)
  const updateNodeParam = useGraphStore((s) => s.updateNodeParam)
  const setSelectedNode = useGraphStore((s) => s.setSelectedNode)

  const selectedNode = nodes.find((n) => n.id === selectedNodeId)
  const typeDef = selectedNode ? getNodeType(selectedNode.data.typeId as string) : undefined

  if (!typeDef || !selectedNode) return null

  const paramValues = (selectedNode.data?.paramValues as Record<string, unknown>) ?? {}

  return (
    <div
      className="absolute z-40 w-[280px] rounded-lg overflow-hidden flex flex-col"
      style={{
        top: 60,
        right: 16,
        maxHeight: 'calc(100vh - 120px)',
        background: 'var(--bg-deep)',
        border: '1px solid var(--border-strong)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
      }}
    >
      <div className="flex items-center justify-between flex-shrink-0">
        <div className="flex-1">
          <PropertyHeader typeDef={typeDef} />
        </div>
        <button
          onClick={() => setSelectedNode(null)}
          className="px-2 py-1 text-xs mr-1"
          style={{ color: 'var(--text-muted)' }}
        >
          ✕
        </button>
      </div>
      <div className="overflow-y-auto flex-1">
        {typeDef.params.length > 0 && (
          <PropertyGroup title={t('properties.parameters')}>
            {typeDef.params.map((param) => (
              <PropertyRow
                key={param.name}
                param={param}
                value={paramValues[param.name] ?? param.default}
                onChange={(val) => updateNodeParam(selectedNode.id, param.name, val)}
              />
            ))}
          </PropertyGroup>
        )}
      </div>
    </div>
  )
}
