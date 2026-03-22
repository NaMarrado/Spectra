import { useT } from '@spectra/i18n'

interface PaletteSearchProps {
  value: string
  onChange: (value: string) => void
}

export function PaletteSearch({ value, onChange }: PaletteSearchProps) {
  const { t } = useT()

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={t('palette.search_placeholder')}
      className="w-full h-[30px] rounded-md px-3 text-xs outline-none"
      style={{
        background: 'var(--bg-base)',
        border: '1px solid var(--border-default)',
        color: 'var(--text-primary)',
      }}
    />
  )
}
