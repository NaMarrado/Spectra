import { useT } from '@spectra/i18n'
import { useGraphStore } from '../../../stores/graph-store'
import { getNodeType } from '@spectra/node-registry'
import { PropertyHeader } from './property-header'
import { PropertyGroup } from './property-group'
import { PropertyRow } from './property-row'

export function PropertiesPanel() {
  const { t } = useT()
  const selectedNodeId = useGraphStore((s) => s.selectedNodeId)
  const nodes = useGraphStore((s) => s.nodes)
  const updateNodeParam = useGraphStore((s) => s.updateNodeParam)

  const selectedNode = nodes.find((n) => n.id === selectedNodeId)
  const typeDef = selectedNode ? getNodeType(selectedNode.data.typeId as string) : undefined
  const paramValues = (selectedNode?.data?.paramValues as Record<string, unknown>) ?? {}

  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{ background: 'var(--bg-deep)', borderLeft: '1px solid var(--border-default)' }}
    >
      {typeDef && selectedNode ? (
        <>
          <PropertyHeader typeDef={typeDef} />
          <div className="flex-1 overflow-y-auto">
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
        </>
      ) : (
        <>
          <div className="p-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <h3 className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              {t('properties.title')}
            </h3>
          </div>
          <div className="flex-1 flex items-center justify-center p-4">
            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              {t('properties.empty')}
            </p>
          </div>
        </>
      )}
    </div>
  )
}
