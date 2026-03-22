import { useT } from '@spectra/i18n'

export function PaletteContainer() {
  const { t } = useT()

  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{ background: 'var(--bg-deep)', borderRight: '1px solid var(--border-default)' }}
    >
      <div className="p-3 pb-2" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <h3 className="text-[10.5px] font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
          {t('palette.title')}
        </h3>
        <input
          type="text"
          placeholder={t('palette.search_placeholder')}
          className="w-full h-[30px] rounded-md px-3 text-xs outline-none"
          style={{
            background: 'var(--bg-base)',
            border: '1px solid var(--border-default)',
            color: 'var(--text-primary)',
          }}
        />
      </div>
      <div className="flex-1 overflow-y-auto py-1.5">
        <PaletteCategory name={t('palette.category.sources')} color="var(--node-source)" count={5} />
        <PaletteCategory name={t('palette.category.materials')} color="var(--node-material)" count={6} />
        <PaletteCategory name={t('palette.category.structures')} color="var(--node-structure)" count={5} />
        <PaletteCategory name={t('palette.category.solvers')} color="var(--node-solver)" count={4} />
        <PaletteCategory name={t('palette.category.analysis')} color="var(--node-analysis)" count={4} />
        <PaletteCategory name={t('palette.category.output')} color="var(--node-output)" count={3} />
      </div>
    </div>
  )
}

function PaletteCategory({ name, color, count }: { name: string; color: string; count: number }) {
  return (
    <div className="mb-0.5">
      <div
        className="flex items-center gap-1.5 px-3 py-1.5 cursor-pointer text-[11.5px] font-medium"
        style={{ color: 'var(--text-secondary)' }}
      >
        <span className="w-[7px] h-[7px] rounded-full flex-shrink-0" style={{ background: color }} />
        {name}
        <span className="ml-auto text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>{count}</span>
      </div>
    </div>
  )
}
