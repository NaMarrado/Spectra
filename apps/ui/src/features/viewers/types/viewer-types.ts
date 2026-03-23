export interface ViewDefinition {
  id: string
  labelKey: string
  detectKey?: string
  universal?: boolean
}

export const VIEW_DEFINITIONS: ViewDefinition[] = [
  { id: 'summary', labelKey: 'viewer.summary', universal: true },
  { id: 'spectrum', labelKey: 'viewer.spectrum', detectKey: 'spectrum' },
  { id: 'layers', labelKey: 'viewer.layers', detectKey: 'image' },
  { id: 'electrical', labelKey: 'viewer.electrical', detectKey: 'electrical' },
  { id: 'profitability', labelKey: 'viewer.profitability', detectKey: 'profitability' },
  { id: 'data', labelKey: 'viewer.data', universal: true },
]
