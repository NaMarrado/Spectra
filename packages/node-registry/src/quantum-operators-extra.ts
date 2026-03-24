import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const commutatorDef: NodeTypeDefinition = {
  id: 'quantum.commutator', name: 'Commutator', category: 'analysis', icon: '[,]',
  inputs: [
    { name: 'operator_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'operator_b', type: 'quantum-object', label: 'B', required: true },
  ],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Result', required: false }],
  params: [{ name: 'kind', label: 'Kind', type: 'select', default: 'normal', options: [
    { label: 'Commutator [A,B]', value: 'normal' }, { label: 'Anti-commutator {A,B}', value: 'anti' },
  ] }],
  python_handler: 'commutator',
  tags: ['quantum'],
}

const projectionDef: NodeTypeDefinition = {
  id: 'quantum.projection', name: 'Projection', category: 'materials', icon: '|n\u27E9\u27E8m|',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Operator', required: false }],
  params: [
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 100, step: 1 },
    { name: 'n', label: 'n', type: 'number', default: 0, min: 0, max: 99, step: 1 },
    { name: 'm', label: 'm', type: 'number', default: 0, min: 0, max: 99, step: 1 },
  ],
  python_handler: 'projection',
  tags: ['quantum'],
}

const identityDef: NodeTypeDefinition = {
  id: 'quantum.identity', name: 'Identity', category: 'materials', icon: 'I',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Operator', required: false }],
  params: [{ name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 100, step: 1 }],
  python_handler: 'identity',
  tags: ['quantum'],
}

const qeyeLike: NodeTypeDefinition = {
  id: 'quantum.qeye-like', name: 'Identity Like', category: 'materials', icon: 'I\u2243',
  inputs: [{ name: 'operator', type: 'quantum-object', label: 'Reference', required: true }],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Identity', required: false }],
  params: [],
  python_handler: 'qeye_like',
  tags: ['quantum'],
}

const qzeroLike: NodeTypeDefinition = {
  id: 'quantum.qzero-like', name: 'Zero Like', category: 'materials', icon: '0\u2243',
  inputs: [{ name: 'operator', type: 'quantum-object', label: 'Reference', required: true }],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Zero', required: false }],
  params: [],
  python_handler: 'qzero_like',
  tags: ['quantum'],
}

const qdiagsDef: NodeTypeDefinition = {
  id: 'quantum.qdiags', name: 'Diagonal Op', category: 'materials', icon: '\u22F1',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Operator', required: false }],
  params: [
    { name: 'diagonals', label: 'Diagonals', type: 'text', default: '1,1' },
    { name: 'offset', label: 'Offset', type: 'number', default: 0, min: -10, max: 10, step: 1 },
    { name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 100, step: 1 },
  ],
  python_handler: 'qdiags',
  tags: ['quantum'],
}

const expandOp: NodeTypeDefinition = {
  id: 'quantum.expand-operator', name: 'Expand Operator', category: 'structures', icon: '\u2197',
  inputs: [{ name: 'operator', type: 'quantum-object', label: 'Operator', required: true }],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Expanded', required: false }],
  params: [
    { name: 'dims', label: 'Dims', type: 'text', default: '2,2' },
    { name: 'targets', label: 'Target', type: 'number', default: 0, min: 0, max: 10, step: 1 },
  ],
  python_handler: 'expand_operator',
  tags: ['quantum'],
}

const qftDef: NodeTypeDefinition = {
  id: 'quantum.qft', name: 'QFT', category: 'solvers', icon: 'QFT',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'QFT', required: false }],
  params: [{ name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 100, step: 1 }],
  python_handler: 'qft',
  tags: ['quantum'],
}

const qutritOps: NodeTypeDefinition = {
  id: 'quantum.qutrit-ops', name: 'Qutrit Operators', category: 'materials', icon: '3\u0302',
  inputs: [],
  outputs: [{ name: 'operators', type: 'quantum-dynamics', label: 'Operators', required: false }],
  params: [],
  python_handler: 'qutrit_ops',
  tags: ['quantum'],
}

const compositeDef: NodeTypeDefinition = {
  id: 'quantum.composite', name: 'Composite', category: 'structures', icon: '\u2297',
  inputs: [
    { name: 'object_a', type: 'quantum-object', label: 'A', required: true },
    { name: 'object_b', type: 'quantum-object', label: 'B', required: true },
  ],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Result', required: false }],
  params: [],
  python_handler: 'composite',
  tags: ['quantum'],
}

const spinJSet: NodeTypeDefinition = {
  id: 'quantum.spin-j-set', name: 'Spin J Set', category: 'materials', icon: 'J\u20D7',
  inputs: [],
  outputs: [{ name: 'operators', type: 'quantum-dynamics', label: 'Jx,Jy,Jz', required: false }],
  params: [{ name: 'j', label: 'Spin j', type: 'number', default: 0.5, min: 0.5, max: 10, step: 0.5 }],
  python_handler: 'spin_j_set',
  tags: ['quantum'],
}

const spinJx: NodeTypeDefinition = {
  id: 'quantum.spin-jx', name: 'Spin Jx', category: 'materials', icon: 'Jx',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Jx', required: false }],
  params: [{ name: 'j', label: 'Spin j', type: 'number', default: 0.5, min: 0.5, max: 10, step: 0.5 }],
  python_handler: 'spin_jx',
  tags: ['quantum'],
}

const spinJy: NodeTypeDefinition = {
  id: 'quantum.spin-jy', name: 'Spin Jy', category: 'materials', icon: 'Jy',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Jy', required: false }],
  params: [{ name: 'j', label: 'Spin j', type: 'number', default: 0.5, min: 0.5, max: 10, step: 0.5 }],
  python_handler: 'spin_jy',
  tags: ['quantum'],
}

const spinJz: NodeTypeDefinition = {
  id: 'quantum.spin-jz', name: 'Spin Jz', category: 'materials', icon: 'Jz',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'Jz', required: false }],
  params: [{ name: 'j', label: 'Spin j', type: 'number', default: 0.5, min: 0.5, max: 10, step: 0.5 }],
  python_handler: 'spin_jz',
  tags: ['quantum'],
}

const spinJp: NodeTypeDefinition = {
  id: 'quantum.spin-jp', name: 'Spin J+', category: 'materials', icon: 'J+',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'J+', required: false }],
  params: [{ name: 'j', label: 'Spin j', type: 'number', default: 0.5, min: 0.5, max: 10, step: 0.5 }],
  python_handler: 'spin_jp',
  tags: ['quantum'],
}

const spinJm: NodeTypeDefinition = {
  id: 'quantum.spin-jm', name: 'Spin J\u2212', category: 'materials', icon: 'J\u2212',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'J\u2212', required: false }],
  params: [{ name: 'j', label: 'Spin j', type: 'number', default: 0.5, min: 0.5, max: 10, step: 0.5 }],
  python_handler: 'spin_jm',
  tags: ['quantum'],
}

const squeezingDef: NodeTypeDefinition = {
  id: 'quantum.squeezing', name: 'Two-Mode Squeeze', category: 'materials', icon: 'S\u2082',
  inputs: [
    { name: 'operator_a', type: 'quantum-object', label: 'a\u2081', required: true },
    { name: 'operator_b', type: 'quantum-object', label: 'a\u2082', required: true },
  ],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'S(z)', required: false }],
  params: [{ name: 'z', label: 'z', type: 'number', default: 0.5, min: -5, max: 5, step: 0.1 }],
  python_handler: 'squeezing',
  tags: ['quantum'],
}

const fcreateDef: NodeTypeDefinition = {
  id: 'quantum.fcreate', name: 'Fermion Create', category: 'materials', icon: 'f\u2020',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'f\u2020', required: false }],
  params: [
    { name: 'n_sites', label: 'Sites', type: 'number', default: 2, min: 1, max: 20, step: 1 },
    { name: 'site', label: 'Site', type: 'number', default: 0, min: 0, max: 19, step: 1 },
  ],
  python_handler: 'fcreate',
  tags: ['quantum'],
}

const fdestroyDef: NodeTypeDefinition = {
  id: 'quantum.fdestroy', name: 'Fermion Destroy', category: 'materials', icon: 'f',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'f', required: false }],
  params: [
    { name: 'n_sites', label: 'Sites', type: 'number', default: 2, min: 1, max: 20, step: 1 },
    { name: 'site', label: 'Site', type: 'number', default: 0, min: 0, max: 19, step: 1 },
  ],
  python_handler: 'fdestroy',
  tags: ['quantum'],
}

const swapOp: NodeTypeDefinition = {
  id: 'quantum.swap-operator', name: 'SWAP Operator', category: 'materials', icon: '\u21C4',
  inputs: [],
  outputs: [{ name: 'operator', type: 'quantum-object', label: 'SWAP', required: false }],
  params: [{ name: 'dimensions', label: 'Dimensions', type: 'number', default: 2, min: 2, max: 100, step: 1 }],
  python_handler: 'swap_operator',
  tags: ['quantum'],
}

export function registerQuantumOperatorsExtra() {
  registerNodeType(commutatorDef)
  registerNodeType(projectionDef)
  registerNodeType(identityDef)
  registerNodeType(qeyeLike)
  registerNodeType(qzeroLike)
  registerNodeType(qdiagsDef)
  registerNodeType(expandOp)
  registerNodeType(qftDef)
  registerNodeType(qutritOps)
  registerNodeType(compositeDef)
  registerNodeType(spinJSet)
  registerNodeType(spinJx)
  registerNodeType(spinJy)
  registerNodeType(spinJz)
  registerNodeType(spinJp)
  registerNodeType(spinJm)
  registerNodeType(squeezingDef)
  registerNodeType(fcreateDef)
  registerNodeType(fdestroyDef)
  registerNodeType(swapOp)
}
