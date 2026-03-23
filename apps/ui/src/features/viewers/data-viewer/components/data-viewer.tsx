import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  type SortingState,
} from '@tanstack/react-table'
import { useState } from 'react'
import { useT } from '@spectra/i18n'
import { useTableData } from '../hooks/use-table-data'

export function DataViewer() {
  const { t } = useT()
  const tableData = useTableData()
  const [sorting, setSorting] = useState<SortingState>([])

  const table = useReactTable({
    data: tableData?.data ?? [],
    columns: tableData?.columns ?? [],
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  if (!tableData) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-auto p-4">
      <table className="w-full border-collapse font-mono text-[12px]">
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((header) => (
                <th
                  key={header.id}
                  className="text-left px-3 py-2 cursor-pointer select-none"
                  style={{
                    borderBottom: '2px solid var(--border-default)',
                    color: 'var(--text-muted)',
                    fontWeight: 600,
                  }}
                  onClick={header.column.getToggleSortingHandler()}
                >
                  <span className="inline-flex items-center gap-1">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    <span className="w-3 text-center text-[9px]">
                      {{ asc: '\u25B2', desc: '\u25BC' }[header.column.getIsSorted() as string] ?? ''}
                    </span>
                  </span>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-[var(--bg-hover)]">
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="px-3 py-1.5"
                  style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
