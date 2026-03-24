import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const entropyRelative: NodeTypeDefinition = {
  id: 'quantum.entropy-relative', name: 'Relative Entropy', category: 'analysis', icon: 'S||',
  inputs: [
    { name: 'state_a', type: 'quantum-object', label: '\u03C1', required: true },
    { name: 'state_b', type: 'quantum-object', label: '\u03C3', required: true },
  ],
  outputs: [{ name: 'entropy', type: 'number', label: 'S(\u03C1||\u03C3)', required: false }],
  params: [],
  python_handler: 'entropy_relative',
  tags: ['quantum'],
}

const varianceDef: NodeTypeDefinition = {
  id: 'quantum.variance', name: 'Variance', category: 'analysis', icon: '\u0394',
  inputs: [
    { name: 'operator', type: 'quantum-object', label: 'Operator', required: true },
    { name: 'state', type: 'quantum-object', label: 'State', required: true },
  ],
  outputs: [{ name: 'value', type: 'number', label: 'Var', required: false }],
  params: [],
  python_handler: 'variance',
  tags: ['quantum'],
}

const dnormDef: NodeTypeDefinition = {
  id: 'quantum.dnorm', name: 'Diamond Norm', category: 'analysis', icon: '\u25C7',
  inputs: [
    { name: 'operator_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'operator_b', type: 'quantum-object', label: 'B', required: false },
  ],
  outputs: [{ name: 'value', type: 'number', label: 'D\u25C7', required: false }],
  params: [],
  python_handler: 'dnorm',
  tags: ['quantum'],
}

const avgGateFidelity: NodeTypeDefinition = {
  id: 'quantum.avg-gate-fidelity', name: 'Avg Gate Fidelity', category: 'analysis', icon: 'F\u0304',
  inputs: [
    { name: 'operator', type: 'quantum-object', label: 'Operator', required: true },
    { name: 'target', type: 'quantum-object', label: 'Target', required: false },
  ],
  outputs: [{ name: 'value', type: 'number', label: 'Fidelity', required: false }],
  params: [],
  python_handler: 'avg_gate_fidelity',
  tags: ['quantum'],
}

const processFidelity: NodeTypeDefinition = {
  id: 'quantum.process-fidelity', name: 'Process Fidelity', category: 'analysis', icon: 'F\u209A',
  inputs: [
    { name: 'operator', type: 'quantum-object', label: 'Operator', required: true },
    { name: 'target', type: 'quantum-object', label: 'Target', required: false },
  ],
  outputs: [{ name: 'value', type: 'number', label: 'Fidelity', required: false }],
  params: [],
  python_handler: 'process_fidelity',
  tags: ['quantum'],
}

const unitarityDef: NodeTypeDefinition = {
  id: 'quantum.unitarity', name: 'Unitarity', category: 'analysis', icon: 'u',
  inputs: [{ name: 'operator', type: 'quantum-object', label: 'Channel', required: true }],
  outputs: [{ name: 'value', type: 'number', label: 'Unitarity', required: false }],
  params: [],
  python_handler: 'unitarity',
  tags: ['quantum'],
}

const entanglingPower: NodeTypeDefinition = {
  id: 'quantum.entangling-power', name: 'Entangling Power', category: 'analysis', icon: 'e\u209A',
  inputs: [{ name: 'operator', type: 'quantum-object', label: 'Gate', required: true }],
  outputs: [{ name: 'value', type: 'number', label: 'Power', required: false }],
  params: [],
  python_handler: 'entangling_power',
  tags: ['quantum'],
}

const buresAngle: NodeTypeDefinition = {
  id: 'quantum.bures-angle', name: 'Bures Angle', category: 'analysis', icon: '\u2220B',
  inputs: [
    { name: 'state_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'state_b', type: 'quantum-object', label: 'B', required: true },
  ],
  outputs: [{ name: 'value', type: 'number', label: 'Angle', required: false }],
  params: [],
  python_handler: 'bures_angle',
  tags: ['quantum'],
}

const buresDist: NodeTypeDefinition = {
  id: 'quantum.bures-dist', name: 'Bures Distance', category: 'analysis', icon: 'dB',
  inputs: [
    { name: 'state_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'state_b', type: 'quantum-object', label: 'B', required: true },
  ],
  outputs: [{ name: 'value', type: 'number', label: 'Distance', required: false }],
  params: [],
  python_handler: 'bures_dist',
  tags: ['quantum'],
}

const hellingerDist: NodeTypeDefinition = {
  id: 'quantum.hellinger-dist', name: 'Hellinger Distance', category: 'analysis', icon: 'dH',
  inputs: [
    { name: 'state_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'state_b', type: 'quantum-object', label: 'B', required: true },
  ],
  outputs: [{ name: 'value', type: 'number', label: 'Distance', required: false }],
  params: [],
  python_handler: 'hellinger_dist',
  tags: ['quantum'],
}

const hilbertDist: NodeTypeDefinition = {
  id: 'quantum.hilbert-dist', name: 'Hilbert Distance', category: 'analysis', icon: 'dHS',
  inputs: [
    { name: 'state_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'state_b', type: 'quantum-object', label: 'B', required: true },
  ],
  outputs: [{ name: 'value', type: 'number', label: 'Distance', required: false }],
  params: [],
  python_handler: 'hilbert_dist',
  tags: ['quantum'],
}

const logNegativity: NodeTypeDefinition = {
  id: 'quantum.log-negativity', name: 'Log Negativity (CV)', category: 'analysis', icon: 'EN',
  inputs: [{ name: 'covariance', type: 'matrix-data', label: 'Covariance', required: true }],
  outputs: [{ name: 'value', type: 'number', label: 'E_N', required: false }],
  params: [],
  python_handler: 'log_negativity',
  tags: ['quantum'],
}

const nThermal: NodeTypeDefinition = {
  id: 'quantum.n-thermal', name: 'Thermal n', category: 'analysis', icon: 'n\u0304',
  inputs: [],
  outputs: [{ name: 'value', type: 'number', label: 'n\u0304', required: false }],
  params: [
    { name: 'frequency', label: '\u03C9', type: 'number', default: 1.0, min: 0.01, max: 1000, step: 0.1 },
    { name: 'thermal_frequency', label: '\u03C9_th', type: 'number', default: 1.0, min: 0.01, max: 1000, step: 0.1 },
  ],
  python_handler: 'n_thermal',
  tags: ['quantum'],
}

export function registerQuantumMetrics() {
  registerNodeType(entropyRelative)
  registerNodeType(varianceDef)
  registerNodeType(dnormDef)
  registerNodeType(avgGateFidelity)
  registerNodeType(processFidelity)
  registerNodeType(unitarityDef)
  registerNodeType(entanglingPower)
  registerNodeType(buresAngle)
  registerNodeType(buresDist)
  registerNodeType(hellingerDist)
  registerNodeType(hilbertDist)
  registerNodeType(logNegativity)
  registerNodeType(nThermal)
}
