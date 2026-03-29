import type { ParamDefinition } from '@spectra/graph-engine'
import { ParamEditor } from '../editors/param-editor'
import { useT } from '@spectra/i18n'

interface PropertyRowProps {
  param: ParamDefinition
  value: unknown
  onChange: (value: unknown) => void
}

export function PropertyRow({ param, value, onChange }: PropertyRowProps) {
  const { t } = useT()
  const label = t(`param.${param.name}`) !== `param.${param.name}` ? t(`param.${param.name}`) : param.label

  const hideLabel = param.type === 'search' && !value

  return (
    <div className="mb-2.5">
      {!hideLabel && (
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>{label}</span>
          {param.type === 'number' && (
            <span className="text-[11px] font-mono" style={{ color: 'var(--text-primary)' }}>
              {String(value)}
            </span>
          )}
        </div>
      )}
      <ParamEditor param={param} value={value} onChange={onChange} />
    </div>
  )
}
