import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const liouvillianDef: NodeTypeDefinition = { id: 'quantum.liouvillian', name: 'Liouvillian', category: 'analysis', icon: '\u2112', inputs: [{ name: 'hamiltonian', type: 'quantum-object', label: 'H', required: true }, { name: 'in_1', type: 'quantum-object', label: 'C Op', required: false }], outputs: [{ name: 'operator', type: 'super-operator', label: 'L', required: false }], params: [], python_handler: 'liouvillian', tags: ['quantum'] }
const lindbladDiss: NodeTypeDefinition = { id: 'quantum.lindblad-dissipator', name: 'Lindblad Dissipator', category: 'analysis', icon: 'D', inputs: [{ name: 'operator_a', type: 'quantum-object', label: 'a', required: true }, { name: 'operator_b', type: 'quantum-object', label: 'b', required: false }], outputs: [{ name: 'operator', type: 'super-operator', label: 'D[a]', required: false }], params: [], python_handler: 'lindblad_dissipator', tags: ['quantum'] }
const spreDef: NodeTypeDefinition = { id: 'quantum.spre', name: 'Spre', category: 'analysis', icon: 'L\u00D7', inputs: [{ name: 'operator', type: 'quantum-object', label: 'A', required: true }], outputs: [{ name: 'operator', type: 'super-operator', label: 'S(A)', required: false }], params: [], python_handler: 'spre', tags: ['quantum'] }
const spostDef: NodeTypeDefinition = { id: 'quantum.spost', name: 'Spost', category: 'analysis', icon: '\u00D7R', inputs: [{ name: 'operator', type: 'quantum-object', label: 'A', required: true }], outputs: [{ name: 'operator', type: 'super-operator', label: 'S(A)', required: false }], params: [], python_handler: 'spost', tags: ['quantum'] }
const superTensorDef: NodeTypeDefinition = { id: 'quantum.super-tensor', name: 'Super Tensor', category: 'structures', icon: '\u2297S', inputs: [{ name: 'object_a', type: 'quantum-object', label: 'A', required: true }, { name: 'object_b', type: 'quantum-object', label: 'B', required: true }], outputs: [{ name: 'operator', type: 'super-operator', label: 'A\u2297B', required: false }], params: [], python_handler: 'super_tensor', tags: ['quantum'] }
const toChiDef: NodeTypeDefinition = { id: 'quantum.to-chi', name: 'To Chi', category: 'analysis', icon: '\u03C7', inputs: [{ name: 'operator', type: 'quantum-object', label: 'Op', required: true }], outputs: [{ name: 'operator', type: 'super-operator', label: '\u03C7', required: false }], params: [], python_handler: 'to_chi', tags: ['quantum'] }
const krausToChoiDef: NodeTypeDefinition = { id: 'quantum.kraus-to-choi', name: 'Kraus\u2192Choi', category: 'analysis', icon: 'K\u2192\u03A7', inputs: [{ name: 'kraus_operators', type: 'quantum-dynamics', label: 'Kraus', required: true }], outputs: [{ name: 'operator', type: 'super-operator', label: 'Choi', required: false }], params: [], python_handler: 'kraus_to_choi', tags: ['quantum'] }
const krausToSuperDef: NodeTypeDefinition = { id: 'quantum.kraus-to-super', name: 'Kraus\u2192Super', category: 'analysis', icon: 'K\u2192S', inputs: [{ name: 'kraus_operators', type: 'quantum-dynamics', label: 'Kraus', required: true }], outputs: [{ name: 'operator', type: 'super-operator', label: 'Super', required: false }], params: [], python_handler: 'kraus_to_super', tags: ['quantum'] }
const opToVector: NodeTypeDefinition = { id: 'quantum.op-to-vector', name: 'Op\u2192Vector', category: 'analysis', icon: '\u2193', inputs: [{ name: 'operator', type: 'quantum-object', label: 'Op', required: true }], outputs: [{ name: 'state', type: 'quantum-object', label: 'Vec', required: false }], params: [], python_handler: 'op_to_vector', tags: ['quantum'] }
const vectorToOp: NodeTypeDefinition = { id: 'quantum.vector-to-op', name: 'Vector\u2192Op', category: 'analysis', icon: '\u2191', inputs: [{ name: 'state', type: 'quantum-object', label: 'Vec', required: true }], outputs: [{ name: 'operator', type: 'quantum-object', label: 'Op', required: false }], params: [], python_handler: 'vector_to_op', tags: ['quantum'] }
const reshuffleDef: NodeTypeDefinition = { id: 'quantum.reshuffle', name: 'Reshuffle', category: 'analysis', icon: '\u21C6', inputs: [{ name: 'operator', type: 'quantum-object', label: 'Op', required: true }], outputs: [{ name: 'operator', type: 'super-operator', label: 'Reshuffled', required: false }], params: [], python_handler: 'reshuffle', tags: ['quantum'] }
const tensorContractDef: NodeTypeDefinition = { id: 'quantum.tensor-contract', name: 'Tensor Contract', category: 'analysis', icon: 'Tr\u2093', inputs: [{ name: 'operator', type: 'quantum-object', label: 'Op', required: true }], outputs: [{ name: 'operator', type: 'quantum-object', label: 'Result', required: false }], params: [{ name: 'pairs', label: 'Pairs', type: 'text', default: '0,1' }], python_handler: 'tensor_contract', tags: ['quantum'] }
const tensorSwapDef: NodeTypeDefinition = { id: 'quantum.tensor-swap', name: 'Tensor Swap', category: 'analysis', icon: '\u21C4', inputs: [{ name: 'operator', type: 'quantum-object', label: 'Op', required: true }], outputs: [{ name: 'operator', type: 'quantum-object', label: 'Swapped', required: false }], params: [{ name: 'pairs', label: 'Pairs', type: 'text', default: '0,1' }], python_handler: 'tensor_swap', tags: ['quantum'] }
const subsystemApplyDef: NodeTypeDefinition = { id: 'quantum.subsystem-apply', name: 'Subsystem Apply', category: 'solvers', icon: '\u2295', inputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: true }, { name: 'channel', type: 'quantum-object', label: 'Channel', required: true }], outputs: [{ name: 'state', type: 'quantum-object', label: 'Result', required: false }], params: [{ name: 'mask', label: 'Mask', type: 'text', default: '1,0' }], python_handler: 'subsystem_apply', tags: ['quantum'] }

export function registerQuantumSuperopsExtra() {
  registerNodeType(liouvillianDef)
  registerNodeType(lindbladDiss)
  registerNodeType(spreDef)
  registerNodeType(spostDef)
  registerNodeType(superTensorDef)
  registerNodeType(toChiDef)
  registerNodeType(krausToChoiDef)
  registerNodeType(krausToSuperDef)
  registerNodeType(opToVector)
  registerNodeType(vectorToOp)
  registerNodeType(reshuffleDef)
  registerNodeType(tensorContractDef)
  registerNodeType(tensorSwapDef)
  registerNodeType(subsystemApplyDef)
}
