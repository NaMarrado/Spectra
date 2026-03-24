import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const wState: NodeTypeDefinition = {
  id: 'quantum.w-state',
  name: 'W State',
  category: 'sources',
  icon: 'W',
  inputs: [],
  outputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: false }],
  params: [
    { name: 'num_qubits', label: 'Qubits', type: 'number', default: 3, min: 2, max: 10, step: 1 },
  ],
  python_handler: 'w_state',
  tags: ['quantum'],
}

const singletState: NodeTypeDefinition = {
  id: 'quantum.singlet-state',
  name: 'Singlet State',
  category: 'sources',
  icon: 'S',
  inputs: [],
  outputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: false }],
  params: [],
  python_handler: 'singlet_state',
  tags: ['quantum'],
}

const tripletStates: NodeTypeDefinition = {
  id: 'quantum.triplet-states',
  name: 'Triplet States',
  category: 'sources',
  icon: 'T',
  inputs: [],
  outputs: [{ name: 'states', type: 'quantum-dynamics', label: 'States', required: false }],
  params: [],
  python_handler: 'triplet_states',
  tags: ['quantum'],
}

const phaseState: NodeTypeDefinition = {
  id: 'quantum.phase-state',
  name: 'Phase Operator',
  category: 'materials',
  icon: '\u03D5',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Operator', required: false }],
  params: [
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 5, min: 2, max: 100, step: 1 },
    { name: 'phi0', label: '\u03D5\u2080', type: 'number', default: 0, min: -6.28, max: 6.28, step: 0.1 },
  ],
  python_handler: 'phase_state',
  tags: ['quantum'],
}

const phaseBasis: NodeTypeDefinition = {
  id: 'quantum.phase-basis',
  name: 'Phase Basis',
  category: 'sources',
  icon: '\u03D5n',
  inputs: [],
  outputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: false }],
  params: [
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 5, min: 2, max: 100, step: 1 },
    { name: 'm', label: 'm', type: 'number', default: 0, min: 0, max: 99, step: 1 },
    { name: 'phi0', label: '\u03D5\u2080', type: 'number', default: 0, min: -6.28, max: 6.28, step: 0.1 },
  ],
  python_handler: 'phase_basis_state',
  tags: ['quantum'],
}

const qstateDef: NodeTypeDefinition = {
  id: 'quantum.qstate',
  name: 'String State',
  category: 'sources',
  icon: 'ud',
  inputs: [],
  outputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: false }],
  params: [
    { name: 'state_string', label: 'State String', type: 'text', default: 'ud' },
  ],
  python_handler: 'qstate',
  tags: ['quantum'],
}

const qutritBasis: NodeTypeDefinition = {
  id: 'quantum.qutrit-basis',
  name: 'Qutrit Basis',
  category: 'sources',
  icon: '3',
  inputs: [],
  outputs: [{ name: 'states', type: 'quantum-dynamics', label: 'States', required: false }],
  params: [],
  python_handler: 'qutrit_basis',
  tags: ['quantum'],
}

const randUnitary: NodeTypeDefinition = {
  id: 'quantum.rand-unitary',
  name: 'Random Unitary',
  category: 'sources',
  icon: 'U?',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Operator', required: false }],
  params: [
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 100, step: 1 },
    { name: 'seed', label: 'Seed', type: 'number', default: 42, min: 0, max: 999999, step: 1 },
  ],
  python_handler: 'rand_unitary',
  tags: ['quantum'],
}

const randHerm: NodeTypeDefinition = {
  id: 'quantum.rand-herm',
  name: 'Random Hermitian',
  category: 'sources',
  icon: 'H?',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Operator', required: false }],
  params: [
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 100, step: 1 },
    { name: 'seed', label: 'Seed', type: 'number', default: 42, min: 0, max: 999999, step: 1 },
  ],
  python_handler: 'rand_herm',
  tags: ['quantum'],
}

const randStochastic: NodeTypeDefinition = {
  id: 'quantum.rand-stochastic',
  name: 'Random Stochastic',
  category: 'sources',
  icon: 'S?',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Operator', required: false }],
  params: [
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 100, step: 1 },
    { name: 'kind', label: 'Kind', type: 'select', default: 'left', options: [
      { label: 'Left', value: 'left' }, { label: 'Right', value: 'right' },
    ] },
    { name: 'seed', label: 'Seed', type: 'number', default: 42, min: 0, max: 999999, step: 1 },
  ],
  python_handler: 'rand_stochastic',
  tags: ['quantum'],
}

const randSuper: NodeTypeDefinition = {
  id: 'quantum.rand-super',
  name: 'Random Super',
  category: 'sources',
  icon: '\u03A3?',
  inputs: [],
  outputs: [{ name: 'operator', type: 'super-operator', label: 'Super', required: false }],
  params: [
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 50, step: 1 },
    { name: 'seed', label: 'Seed', type: 'number', default: 42, min: 0, max: 999999, step: 1 },
  ],
  python_handler: 'rand_super',
  tags: ['quantum'],
}

const randSuperBcsz: NodeTypeDefinition = {
  id: 'quantum.rand-super-bcsz',
  name: 'Random BCSZ',
  category: 'sources',
  icon: 'B?',
  inputs: [],
  outputs: [{ name: 'operator', type: 'super-operator', label: 'Super', required: false }],
  params: [
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 50, step: 1 },
    { name: 'seed', label: 'Seed', type: 'number', default: 42, min: 0, max: 999999, step: 1 },
  ],
  python_handler: 'rand_super_bcsz',
  tags: ['quantum'],
}

const randKrausMap: NodeTypeDefinition = {
  id: 'quantum.rand-kraus-map',
  name: 'Random Kraus Map',
  category: 'sources',
  icon: 'K?',
  inputs: [],
  outputs: [{ name: 'kraus_operators', type: 'quantum-dynamics', label: 'Kraus', required: false }],
  params: [
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 50, step: 1 },
    { name: 'seed', label: 'Seed', type: 'number', default: 42, min: 0, max: 999999, step: 1 },
  ],
  python_handler: 'rand_kraus_map',
  tags: ['quantum'],
}

export function registerQuantumStatesExtra() {
  registerNodeType(wState)
  registerNodeType(singletState)
  registerNodeType(tripletStates)
  registerNodeType(phaseState)
  registerNodeType(phaseBasis)
  registerNodeType(qstateDef)
  registerNodeType(qutritBasis)
  registerNodeType(randUnitary)
  registerNodeType(randHerm)
  registerNodeType(randStochastic)
  registerNodeType(randSuper)
  registerNodeType(randSuperBcsz)
  registerNodeType(randKrausMap)
}
