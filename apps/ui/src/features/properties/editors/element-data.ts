import { ChemElements } from '@chemistry/elements'

export interface ElementInfo {
  number: number
  symbol: string
  name: string
  mass: number
  category: string
  row: number
  col: number
}

export const CATEGORY_COLORS: Record<string, string> = {
  'alkali-metal': '#ef4444',
  'alkaline-earth': '#f97316',
  'transition-metal': '#3b82f6',
  'post-transition': '#22c55e',
  'metalloid': '#14b8a6',
  'nonmetal': '#a855f7',
  'halogen': '#ec4899',
  'noble-gas': '#8b5cf6',
  'lanthanide': '#06b6d4',
  'actinide': '#f59e0b',
  'unknown': '#6b7280',
}

const CATEGORY_MAP: Record<number, string> = {
  1: 'nonmetal', 2: 'noble-gas',
  3: 'alkali-metal', 4: 'alkaline-earth', 5: 'metalloid', 6: 'nonmetal', 7: 'nonmetal', 8: 'nonmetal', 9: 'halogen', 10: 'noble-gas',
  11: 'alkali-metal', 12: 'alkaline-earth', 13: 'post-transition', 14: 'metalloid', 15: 'nonmetal', 16: 'nonmetal', 17: 'halogen', 18: 'noble-gas',
  19: 'alkali-metal', 20: 'alkaline-earth', 31: 'post-transition', 32: 'metalloid', 33: 'metalloid', 34: 'nonmetal', 35: 'halogen', 36: 'noble-gas',
  37: 'alkali-metal', 38: 'alkaline-earth', 49: 'post-transition', 50: 'post-transition', 51: 'metalloid', 52: 'metalloid', 53: 'halogen', 54: 'noble-gas',
  55: 'alkali-metal', 56: 'alkaline-earth', 81: 'post-transition', 82: 'post-transition', 83: 'post-transition', 84: 'post-transition', 85: 'halogen', 86: 'noble-gas',
  87: 'alkali-metal', 88: 'alkaline-earth', 118: 'noble-gas',
}

function getCategory(id: number): string {
  if (CATEGORY_MAP[id]) return CATEGORY_MAP[id]
  if (id >= 57 && id <= 71) return 'lanthanide'
  if (id >= 89 && id <= 103) return 'actinide'
  if ((id >= 21 && id <= 30) || (id >= 39 && id <= 48) || (id >= 72 && id <= 80) || (id >= 104 && id <= 112)) return 'transition-metal'
  if (id >= 113 && id <= 117) return 'unknown'
  return 'unknown'
}

// La (57) and Ac (89) go in main table at row 6/7 col 3
// Ce-Lu (58-71) go in lanthanide row 9
// Th-Lr (90-103) go in actinide row 10
// Library puts La at row 9 and Ac at row 10 — we override
const POSITION_OVERRIDES: Record<number, { row: number; col: number }> = {
  57: { row: 6, col: 3 },   // La → main table under Y
  89: { row: 7, col: 3 },   // Ac → main table under La
}

export const ELEMENTS: ElementInfo[] = ChemElements.getAll().map((el) => {
  const override = POSITION_OVERRIDES[el.id]
  return {
    number: el.id,
    symbol: el.symbol,
    name: el.name,
    mass: el.mass,
    category: getCategory(el.id),
    row: override?.row ?? el.posX,
    col: override?.col ?? el.posY,
  }
})
