import { useMemo } from 'react'
import { useSimulationStore } from '../../../../stores/simulation-store'
import type { ColumnDef } from '@tanstack/react-table'

interface SpectrumRow {
  wavelength: number
  absorption: number
  reflection: number
}

export function useTableData() {
  const results = useSimulationStore((s) => s.results)

  return useMemo(() => {
    const spectrum = results?.spectrum as SpectrumRow[] | undefined
    if (!spectrum || spectrum.length === 0) return null

    const columns: ColumnDef<SpectrumRow, number>[] = [
      {
        accessorKey: 'wavelength',
        header: '\u03BB (nm)',
        cell: (info) => Math.round(info.getValue()),
      },
      {
        accessorKey: 'absorption',
        header: 'A (%)',
        cell: (info) => info.getValue().toFixed(2),
      },
      {
        accessorKey: 'reflection',
        header: 'R (%)',
        cell: (info) => info.getValue().toFixed(2),
      },
    ]

    return { data: spectrum, columns }
  }, [results])
}
