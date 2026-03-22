export function exportSpectrumCSV(data: { wavelength: number; absorption: number; reflection: number }[]): string {
  const header = 'wavelength_nm,absorption_pct,reflection_pct'
  const rows = data.map((d) => `${d.wavelength},${d.absorption},${d.reflection}`)
  return [header, ...rows].join('\n')
}

export function downloadCSV(csv: string, filename: string) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
