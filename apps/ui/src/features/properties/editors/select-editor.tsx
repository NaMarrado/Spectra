import type { ParamDefinition } from '@spectra/graph-engine'
import { useT } from '@spectra/i18n'

interface SelectEditorProps {
  param: ParamDefinition
  value: string
  onChange: (value: string) => void
}

export function SelectEditor({ param, value, onChange }: SelectEditorProps) {
  const { t } = useT()

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-7 rounded px-2 text-xs outline-none appearance-none cursor-pointer"
      style={{
        background: 'var(--bg-base)',
        border: '1px solid var(--border-default)',
        color: 'var(--text-primary)',
      }}
    >
      {param.options?.map((opt) => {
        const label = t(`option.${opt.value}`) !== `option.${opt.value}` ? t(`option.${opt.value}`) : opt.label
        return <option key={opt.value} value={opt.value}>{label}</option>
      })}
    </select>
  )
}
