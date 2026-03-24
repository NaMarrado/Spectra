import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const revenueStream: NodeTypeDefinition = { id: 'utility.revenue-stream', name: 'Revenue Stream', category: 'utility', icon: '\u2191', inputs: [{ name: 'value', type: 'any', label: 'Value', required: true }], outputs: [{ name: 'revenue', type: 'cost', label: 'Revenue', required: false }], params: [{ name: 'unit_price', label: 'Unit Price', type: 'number', default: 0, min: 0, max: 100000, step: 0.1 }, { name: 'quantity', label: 'Quantity / Area', type: 'number', default: 1, min: 0.01, max: 10000, step: 1 }, { name: 'hours_per_day', label: 'Hours/Day', type: 'number', default: 24, min: 0.1, max: 24, step: 0.5 }, { name: 'unit_label', label: 'Unit Label', type: 'text', default: 'kWh' }, { name: 'currency', label: 'Currency', type: 'text', default: 'CZK' }], python_handler: 'revenue_stream',
  tags: ['universal'] }
const costItem: NodeTypeDefinition = { id: 'utility.cost-item', name: 'Cost Item', category: 'utility', icon: '\u2193', inputs: [], outputs: [{ name: 'cost_item', type: 'cost', label: 'Cost', required: false }], params: [{ name: 'name', label: 'Name', type: 'text', default: '' }, { name: 'amount', label: 'Amount', type: 'number', default: 0, min: 0, max: 100000000, step: 100 }, { name: 'frequency', label: 'Frequency', type: 'select', default: 'one-time', options: [{ label: 'One-time', value: 'one-time' }, { label: 'Yearly', value: 'yearly' }, { label: 'Monthly', value: 'monthly' }] }], python_handler: 'cost_item',
  tags: ['universal'] }
const profitabilityNode: NodeTypeDefinition = { id: 'utility.profitability', name: 'Profitability', category: 'analysis', icon: '\u03A3', inputs: [{ name: 'in_1', type: 'any', label: 'Input', required: false }], outputs: [{ name: 'profitability', type: 'profitability', label: 'Profitability', required: false }], params: [{ name: 'lifespan_years', label: 'Lifespan (years)', type: 'number', default: 25, min: 1, max: 100, step: 1 }], python_handler: 'profitability',
  tags: ['universal'] }
const outputNode: NodeTypeDefinition = { id: '__output__', name: 'Output', category: 'output', icon: '\u25CE', inputs: [{ name: 'in_1', type: 'any', label: 'Input', required: false }], outputs: [], params: [], python_handler: 'output_collector',
  tags: ['universal'] }
const mathNode: NodeTypeDefinition = { id: 'utility.math', name: 'Math', category: 'utility', icon: '=', inputs: [{ name: 'in_1', type: 'number', label: 'Input 1', required: false }], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'multiply', options: [{ label: 'Add (+)', value: 'add' }, { label: 'Subtract (-)', value: 'subtract' }, { label: 'Multiply (\u00D7)', value: 'multiply' }, { label: 'Divide (\u00F7)', value: 'divide' }] }], python_handler: 'math_node',
  tags: ['universal'] }
const scaleNode: NodeTypeDefinition = { id: 'utility.scale', name: 'Scale', category: 'utility', icon: '\u00D7', inputs: [{ name: 'value', type: 'any', label: 'Value', required: true }], outputs: [{ name: 'scaled', type: 'any', label: 'Scaled', required: false }], params: [{ name: 'multiplier', label: 'Multiplier', type: 'number', default: 1, min: 0, max: 10000, step: 1 }, { name: 'label', label: 'Label', type: 'text', default: '' }], python_handler: 'scale_node',
  tags: ['universal'] }
const commentBox: NodeTypeDefinition = { id: '__comment__', name: 'Comment Box', category: 'groups', icon: '\u2610', inputs: [], outputs: [], params: [{ name: 'label', label: 'Title', type: 'text', default: 'Comment' }, { name: 'color', label: 'Color', type: 'text', default: '#06b6d4' }], python_handler: '',
  tags: ['universal'] }

export function registerUtilityNodes() {
  registerNodeType(revenueStream)
  registerNodeType(costItem)
  registerNodeType(profitabilityNode)
  registerNodeType(outputNode)
  registerNodeType(mathNode)
  registerNodeType(scaleNode)
  registerNodeType(commentBox)
}
