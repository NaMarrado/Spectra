import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const corr2op1t: NodeTypeDefinition = {
  id: 'quantum.correlation-2op-1t', name: 'Correlation 2Op 1T', category: 'analysis', icon: '\u27E8AB\u27E9',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true },
    { name: 'initial_state', type: 'quantum-object', label: 'State', required: true },
    { name: 'operator_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'operator_b', type: 'quantum-object', label: 'B', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false },
  ],
  outputs: [{ name: 'correlation', type: 'correlation-data', label: 'Corr', required: false }],
  params: [
    { name: 'tau_max', label: '\u03C4 max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'tau_steps', label: '\u03C4 steps', type: 'number', default: 200, min: 10, max: 5000, step: 50 },
  ],
  python_handler: 'correlation_2op_1t',
  tags: ['quantum'],
}

const corr2op2t: NodeTypeDefinition = {
  id: 'quantum.correlation-2op-2t', name: 'Correlation 2Op 2T', category: 'analysis', icon: '\u27E8AB\u27E9\u2082',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true },
    { name: 'initial_state', type: 'quantum-object', label: 'State', required: true },
    { name: 'operator_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'operator_b', type: 'quantum-object', label: 'B', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false },
  ],
  outputs: [{ name: 'correlation', type: 'correlation-data', label: 'Corr', required: false }],
  params: [
    { name: 't_max', label: 'T max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'tau_max', label: '\u03C4 max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 't_steps', label: 'T steps', type: 'number', default: 50, min: 5, max: 500, step: 10 },
    { name: 'tau_steps', label: '\u03C4 steps', type: 'number', default: 50, min: 5, max: 500, step: 10 },
  ],
  python_handler: 'correlation_2op_2t',
  tags: ['quantum'],
}

const corr3op: NodeTypeDefinition = {
  id: 'quantum.correlation-3op', name: 'Correlation 3Op', category: 'analysis', icon: '\u27E8ABC\u27E9',
  inputs: [
    { name: 'initial_state', type: 'quantum-object', label: 'State', required: true },
    { name: 'operator_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'operator_b', type: 'quantum-object', label: 'B', required: true },
    { name: 'operator_c', type: 'quantum-object', label: 'C', required: true },
  ],
  outputs: [{ name: 'correlation', type: 'correlation-data', label: 'Corr', required: false }],
  params: [
    { name: 'solver', label: 'Solver', type: 'select', default: 'me', options: [{ label: 'ME', value: 'me' }, { label: 'ES', value: 'es' }] },
    { name: 't_max', label: 'T max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'tau_max', label: '\u03C4 max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 't_steps', label: 'T steps', type: 'number', default: 50, min: 5, max: 500, step: 10 },
    { name: 'tau_steps', label: '\u03C4 steps', type: 'number', default: 50, min: 5, max: 500, step: 10 },
  ],
  python_handler: 'correlation_3op',
  tags: ['quantum'],
}

const corr3op1t: NodeTypeDefinition = {
  id: 'quantum.correlation-3op-1t', name: 'Correlation 3Op 1T', category: 'analysis', icon: '\u27E8ABC\u27E9\u2081',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true },
    { name: 'initial_state', type: 'quantum-object', label: 'State', required: true },
    { name: 'operator_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'operator_b', type: 'quantum-object', label: 'B', required: true },
    { name: 'operator_c', type: 'quantum-object', label: 'C', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false },
  ],
  outputs: [{ name: 'correlation', type: 'correlation-data', label: 'Corr', required: false }],
  params: [
    { name: 'tau_max', label: '\u03C4 max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'tau_steps', label: '\u03C4 steps', type: 'number', default: 200, min: 10, max: 5000, step: 50 },
  ],
  python_handler: 'correlation_3op_1t',
  tags: ['quantum'],
}

const corr3op2t: NodeTypeDefinition = {
  id: 'quantum.correlation-3op-2t', name: 'Correlation 3Op 2T', category: 'analysis', icon: '\u27E8ABC\u27E9\u2082',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true },
    { name: 'initial_state', type: 'quantum-object', label: 'State', required: true },
    { name: 'operator_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'operator_b', type: 'quantum-object', label: 'B', required: true },
    { name: 'operator_c', type: 'quantum-object', label: 'C', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false },
  ],
  outputs: [{ name: 'correlation', type: 'correlation-data', label: 'Corr', required: false }],
  params: [
    { name: 't_max', label: 'T max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'tau_max', label: '\u03C4 max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 't_steps', label: 'T steps', type: 'number', default: 50, min: 5, max: 500, step: 10 },
    { name: 'tau_steps', label: '\u03C4 steps', type: 'number', default: 50, min: 5, max: 500, step: 10 },
  ],
  python_handler: 'correlation_3op_2t',
  tags: ['quantum'],
}

const spectrumDef: NodeTypeDefinition = {
  id: 'quantum.spectrum', name: 'Power Spectrum', category: 'analysis', icon: 'S(\u03C9)',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true },
    { name: 'operator_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'operator_b', type: 'quantum-object', label: 'B', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false },
  ],
  outputs: [{ name: 'spectrum_result', type: 'spectrum-result', label: 'Spectrum', required: false }],
  params: [
    { name: 'w_min', label: '\u03C9 min', type: 'number', default: -10, min: -1000, max: 0, step: 1 },
    { name: 'w_max', label: '\u03C9 max', type: 'number', default: 10, min: 0, max: 1000, step: 1 },
    { name: 'w_steps', label: '\u03C9 steps', type: 'number', default: 200, min: 10, max: 5000, step: 50 },
  ],
  python_handler: 'spectrum',
  tags: ['quantum'],
}

const spectrumFft: NodeTypeDefinition = {
  id: 'quantum.spectrum-fft', name: 'Spectrum FFT', category: 'analysis', icon: '\u2131S',
  inputs: [{ name: 'correlation', type: 'correlation-data', label: 'Correlation', required: true }],
  outputs: [{ name: 'spectrum_result', type: 'spectrum-result', label: 'Spectrum', required: false }],
  params: [],
  python_handler: 'spectrum_fft',
  tags: ['quantum'],
}

const g1Def: NodeTypeDefinition = {
  id: 'quantum.coherence-g1', name: 'g\u00B9(\u03C4)', category: 'analysis', icon: 'g\u00B9',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true },
    { name: 'initial_state', type: 'quantum-object', label: 'State', required: true },
    { name: 'operator', type: 'quantum-object', label: 'a', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false },
  ],
  outputs: [{ name: 'correlation', type: 'correlation-data', label: 'g\u00B9', required: false }],
  params: [
    { name: 'tau_max', label: '\u03C4 max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'tau_steps', label: '\u03C4 steps', type: 'number', default: 200, min: 10, max: 5000, step: 50 },
  ],
  python_handler: 'coherence_g1',
  tags: ['quantum'],
}

const g2Def: NodeTypeDefinition = {
  id: 'quantum.coherence-g2', name: 'g\u00B2(\u03C4)', category: 'analysis', icon: 'g\u00B2',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true },
    { name: 'initial_state', type: 'quantum-object', label: 'State', required: true },
    { name: 'operator', type: 'quantum-object', label: 'a', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false },
  ],
  outputs: [{ name: 'correlation', type: 'correlation-data', label: 'g\u00B2', required: false }],
  params: [
    { name: 'tau_max', label: '\u03C4 max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'tau_steps', label: '\u03C4 steps', type: 'number', default: 200, min: 10, max: 5000, step: 50 },
  ],
  python_handler: 'coherence_g2',
  tags: ['quantum'],
}

export function registerQuantumCorrelation() {
  registerNodeType(corr2op1t)
  registerNodeType(corr2op2t)
  registerNodeType(corr3op)
  registerNodeType(corr3op1t)
  registerNodeType(corr3op2t)
  registerNodeType(spectrumDef)
  registerNodeType(spectrumFft)
  registerNodeType(g1Def)
  registerNodeType(g2Def)
}
