import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const scatteringProb: NodeTypeDefinition = { id: 'quantum.scattering-prob', name: 'Scattering Prob', category: 'solvers', icon: 'P\u209B', inputs: [{ name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true }, { name: 'initial_state', type: 'quantum-object', label: '\u03C8\u2080', required: true }, { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false }], outputs: [{ name: 'value', type: 'number', label: 'Prob', required: false }], params: [{ name: 'n_emissions', label: 'Emissions', type: 'number', default: 1, min: 1, max: 10, step: 1 }, { name: 't_max', label: 'T max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 }, { name: 'time_steps', label: 'Steps', type: 'number', default: 100, min: 10, max: 5000, step: 50 }], python_handler: 'scattering_prob' }
const temporalBasis: NodeTypeDefinition = { id: 'quantum.temporal-basis', name: 'Temporal Basis', category: 'sources', icon: 't|n\u27E9', inputs: [], outputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: false }], params: [{ name: 'indices', label: 'Indices', type: 'text', default: '0' }, { name: 'n_time_bins', label: 'Time Bins', type: 'number', default: 10, min: 1, max: 100, step: 1 }], python_handler: 'temporal_basis' }
const temporalScattered: NodeTypeDefinition = { id: 'quantum.temporal-scattered', name: 'Temporal Scattered', category: 'solvers', icon: '\u03C8\u209B', inputs: [{ name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true }, { name: 'initial_state', type: 'quantum-object', label: '\u03C8\u2080', required: true }, { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false }], outputs: [{ name: 'state', type: 'quantum-object', label: '\u03C8 out', required: false }], params: [{ name: 'n_emissions', label: 'Emissions', type: 'number', default: 1, min: 1, max: 10, step: 1 }, { name: 't_max', label: 'T max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 }, { name: 'time_steps', label: 'Steps', type: 'number', default: 100, min: 10, max: 5000, step: 50 }], python_handler: 'temporal_scattered' }

export function registerQuantumScattering() {
  registerNodeType(scatteringProb)
  registerNodeType(temporalBasis)
  registerNodeType(temporalScattered)
}
