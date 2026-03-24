import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const ssesolveDef: NodeTypeDefinition = {
  id: 'quantum.ssesolve', name: 'Stochastic Schr\u00F6dinger', category: 'solvers', icon: 'SSE',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'Hamiltonian', required: true },
    { name: 'initial_state', type: 'quantum-object', label: 'Initial State', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'SC Op', required: false },
  ],
  outputs: [{ name: 'dynamics', type: 'quantum-dynamics', label: 'Dynamics', required: false }],
  params: [
    { name: 't_max', label: 'T max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'time_steps', label: 'Time Steps', type: 'number', default: 200, min: 10, max: 5000, step: 50 },
    { name: 'num_trajectories', label: 'Trajectories', type: 'number', default: 100, min: 1, max: 10000, step: 10 },
  ],
  python_handler: 'ssesolve',
  tags: ['quantum'],
}

const fmmesolveDef: NodeTypeDefinition = {
  id: 'quantum.fmmesolve', name: 'Floquet-Markov ME', category: 'solvers', icon: 'FME',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'Hamiltonian', required: true },
    { name: 'initial_state', type: 'quantum-object', label: 'Initial State', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'Collapse Op', required: false },
  ],
  outputs: [{ name: 'dynamics', type: 'quantum-dynamics', label: 'Dynamics', required: false }],
  params: [
    { name: 't_max', label: 'T max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'time_steps', label: 'Time Steps', type: 'number', default: 200, min: 10, max: 5000, step: 50 },
    { name: 'T_period', label: 'Period T', type: 'number', default: 1.0, min: 0.01, max: 100, step: 0.1 },
    { name: 'w_th', label: 'Thermal \u03C9', type: 'number', default: 0, min: 0, max: 100, step: 0.1 },
  ],
  python_handler: 'fmmesolve',
  tags: ['quantum'],
}

const nmMcsolveDef: NodeTypeDefinition = {
  id: 'quantum.nm-mcsolve', name: 'Non-Markov MC', category: 'solvers', icon: 'NM',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'Hamiltonian', required: true },
    { name: 'initial_state', type: 'quantum-object', label: 'Initial State', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'Op', required: false },
  ],
  outputs: [{ name: 'dynamics', type: 'quantum-dynamics', label: 'Dynamics', required: false }],
  params: [
    { name: 't_max', label: 'T max', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'time_steps', label: 'Time Steps', type: 'number', default: 200, min: 10, max: 5000, step: 50 },
    { name: 'num_trajectories', label: 'Trajectories', type: 'number', default: 100, min: 1, max: 10000, step: 10 },
    { name: 'rate', label: 'Rate', type: 'number', default: 1.0, min: 0, max: 100, step: 0.1 },
  ],
  python_handler: 'nm_mcsolve',
  tags: ['quantum'],
}

const propagatorDef: NodeTypeDefinition = {
  id: 'quantum.propagator', name: 'Propagator', category: 'solvers', icon: 'U(t)',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'Hamiltonian', required: true },
    { name: 'in_1', type: 'quantum-object', label: 'Collapse Op', required: false },
  ],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'U(t)', required: false }],
  params: [
    { name: 'time', label: 'Time', type: 'number', default: 1.0, min: 0.01, max: 1000, step: 0.1 },
  ],
  python_handler: 'propagator',
  tags: ['quantum'],
}

const propagatorSsDef: NodeTypeDefinition = {
  id: 'quantum.propagator-ss', name: 'Propagator Steady State', category: 'solvers', icon: 'U\u221E',
  inputs: [{ name: 'propagator', type: 'quantum-object', label: 'Propagator', required: true }],
  outputs: [{ name: 'state', type: 'quantum-object', label: 'Steady State', required: false }],
  params: [],
  python_handler: 'propagator_steadystate',
  tags: ['quantum'],
}

const ssFloquetDef: NodeTypeDefinition = {
  id: 'quantum.steadystate-floquet', name: 'Floquet Steady State', category: 'solvers', icon: 'F\u221E',
  inputs: [
    { name: 'hamiltonian', type: 'quantum-object', label: 'H\u2080', required: true },
    { name: 'drive_operator', type: 'quantum-object', label: 'H(t)', required: false },
    { name: 'in_1', type: 'quantum-object', label: 'Collapse Op', required: false },
  ],
  outputs: [{ name: 'state', type: 'quantum-object', label: 'Steady State', required: false }],
  params: [
    { name: 'drive_frequency', label: '\u03C9 drive', type: 'number', default: 1.0, min: 0.01, max: 100, step: 0.1 },
    { name: 'iterations', label: 'Iterations', type: 'number', default: 3, min: 1, max: 20, step: 1 },
  ],
  python_handler: 'steadystate_floquet',
  tags: ['quantum'],
}

export function registerQuantumSolversExtra() {
  registerNodeType(ssesolveDef)
  registerNodeType(fmmesolveDef)
  registerNodeType(nmMcsolveDef)
  registerNodeType(propagatorDef)
  registerNodeType(propagatorSsDef)
  registerNodeType(ssFloquetDef)
}
