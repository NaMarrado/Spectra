import React from 'react'
import { useT } from '@spectra/i18n'
import { useSimulationStore } from '../../../stores/simulation-store'

function summarize(value: unknown, t: (key: string) => string): string {
  if (value === null || value === undefined) return 'null'
  if (typeof value === 'boolean') return value ? 'true' : 'false'
  if (typeof value === 'number') {
    if (Number.isInteger(value)) return String(value)
    if (Math.abs(value) < 0.001 || Math.abs(value) > 1e6) return value.toExponential(3)
    return value.toPrecision(5)
  }
  if (typeof value === 'string') return value.length > 30 ? value.slice(0, 27) + '...' : value
  if (Array.isArray(value)) return `[${value.length} ${t('common.items')}]`
  if (typeof value === 'object') {
    const keys = Object.keys(value)
    if (keys.length <= 3) return `{${keys.join(', ')}}`
    return `{${keys.length} ${t('results.node_data.keys')}}`
  }
  return String(value)
}

interface Props {
  nodeId: string
  paramValues?: Record<string, unknown>
}

export const NodeDataPreview = React.memo(function NodeDataPreview({ nodeId, paramValues }: Props) {
  const { t } = useT()
  const inputs = useSimulationStore((s) => s.nodeInputs[nodeId])
  const outputs = useSimulationStore((s) => s.perNodeOutputs[nodeId])

  const hasParams = paramValues && Object.keys(paramValues).length > 0
  const hasInputs = inputs && Object.keys(inputs).length > 0
  const hasOutputs = outputs && Object.keys(outputs).length > 0

  if (!hasParams && !hasInputs && !hasOutputs) return null

  return (
    <div
      className="text-[9.5px] font-mono mx-2 mb-1 rounded nowheel nopan"
      onWheel={(e) => e.stopPropagation()}
      style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)' }}
    >
      {hasParams && (
        <div className="px-2 py-1" style={{ borderBottom: (hasInputs || hasOutputs) ? '1px dashed var(--border-subtle)' : undefined }}>
          <div className="uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-muted)', fontSize: 8 }}>{t('results.node_data.params')}</div>
          <div style={{ maxHeight: 60, overflowY: 'auto' }}>
            {Object.entries(paramValues).map(([k, v]) => (
              <div key={k} className="truncate" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--text-muted)' }}>{k}: </span>
                {summarize(v, t)}
              </div>
            ))}
          </div>
        </div>
      )}
      {hasInputs && (
        <div className="px-2 py-1" style={{ borderBottom: hasOutputs ? '1px dashed var(--border-subtle)' : undefined }}>
          <div className="uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-muted)', fontSize: 8 }}>{t('results.node_data.input')}</div>
          <div style={{ maxHeight: 60, overflowY: 'auto' }}>
            {Object.entries(inputs).map(([k, v]) => (
              <div key={k} className="truncate" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--text-muted)' }}>{k}: </span>
                {summarize(v, t)}
              </div>
            ))}
          </div>
        </div>
      )}
      {hasOutputs && (
        <div className="px-2 py-1">
          <div className="uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-muted)', fontSize: 8 }}>{t('results.node_data.output')}</div>
          <div style={{ maxHeight: 60, overflowY: 'auto' }}>
            {Object.entries(outputs).map(([k, v]) => (
              <div key={k} className="truncate" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--text-muted)' }}>{k}: </span>
                {summarize(v, t)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
})
