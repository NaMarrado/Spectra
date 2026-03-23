export interface ViewDefinition {
  id: string
  labelKey: string
  detectKey?: string
  universal?: boolean
}

export const VIEW_DEFINITIONS: ViewDefinition[] = [
  { id: 'summary', labelKey: 'view_switcher.summary', universal: true },
  { id: 'spectrum', labelKey: 'view_switcher.spectrum', detectKey: 'spectrum' },
  { id: 'layers', labelKey: 'view_switcher.layers', detectKey: 'image' },
  { id: 'electrical', labelKey: 'view_switcher.electrical', detectKey: 'electrical' },
  { id: 'profitability', labelKey: 'view_switcher.profitability', detectKey: 'profitability' },
  { id: 'data', labelKey: 'view_switcher.data', universal: true },
]
