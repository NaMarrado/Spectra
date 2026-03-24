import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const enrFock: NodeTypeDefinition = { id: 'quantum.enr-fock', name: 'ENR Fock', category: 'sources', icon: 'E|n\u27E9', inputs: [], outputs: [{ name: 'state', type: 'enr-state', label: 'State', required: false }], params: [{ name: 'dims', label: 'Dims', type: 'text', default: '2,2' }, { name: 'excitations', label: 'Excitations', type: 'number', default: 2, min: 1, max: 50, step: 1 }, { name: 'state', label: 'State', type: 'text', default: '1,0' }], python_handler: 'enr_fock', tags: ['quantum'] }
const enrThermalDm: NodeTypeDefinition = { id: 'quantum.enr-thermal-dm', name: 'ENR Thermal DM', category: 'sources', icon: 'ET', inputs: [], outputs: [{ name: 'state', type: 'enr-state', label: 'State', required: false }], params: [{ name: 'dims', label: 'Dims', type: 'text', default: '2,2' }, { name: 'excitations', label: 'Excitations', type: 'number', default: 2, min: 1, max: 50, step: 1 }, { name: 'n', label: 'Mean n', type: 'number', default: 1, min: 0, max: 50, step: 0.1 }], python_handler: 'enr_thermal_dm', tags: ['quantum'] }
const enrDestroy: NodeTypeDefinition = { id: 'quantum.enr-destroy', name: 'ENR Destroy', category: 'materials', icon: 'Ea', inputs: [], outputs: [{ name: 'operators', type: 'quantum-dynamics', label: 'Ops', required: false }], params: [{ name: 'dims', label: 'Dims', type: 'text', default: '2,2' }, { name: 'excitations', label: 'Excitations', type: 'number', default: 2, min: 1, max: 50, step: 1 }], python_handler: 'enr_destroy', tags: ['quantum'] }
const enrIdentity: NodeTypeDefinition = { id: 'quantum.enr-identity', name: 'ENR Identity', category: 'materials', icon: 'EI', inputs: [], outputs: [{ name: 'operator', type: 'quantum-object', label: 'I', required: false }], params: [{ name: 'dims', label: 'Dims', type: 'text', default: '2,2' }, { name: 'excitations', label: 'Excitations', type: 'number', default: 2, min: 1, max: 50, step: 1 }], python_handler: 'enr_identity', tags: ['quantum'] }
const enrTensor: NodeTypeDefinition = { id: 'quantum.enr-tensor', name: 'ENR Tensor', category: 'structures', icon: 'E\u2297', inputs: [{ name: 'object_a', type: 'quantum-object', label: 'A', required: true }, { name: 'object_b', type: 'quantum-object', label: 'B', required: true }], outputs: [{ name: 'operator', type: 'quantum-object', label: 'Result', required: false }], params: [], python_handler: 'enr_tensor', tags: ['quantum'] }
const enrPtrace: NodeTypeDefinition = { id: 'quantum.enr-ptrace', name: 'ENR Partial Trace', category: 'analysis', icon: 'ETr', inputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: true }], outputs: [{ name: 'state', type: 'quantum-object', label: 'Reduced', required: false }], params: [{ name: 'sel', label: 'Select', type: 'text', default: '0' }], python_handler: 'enr_ptrace', tags: ['quantum'] }
const enrStateDicts: NodeTypeDefinition = { id: 'quantum.enr-state-dicts', name: 'ENR State Dicts', category: 'analysis', icon: 'E{}', inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Info', required: false }], params: [{ name: 'dims', label: 'Dims', type: 'text', default: '2,2' }, { name: 'excitations', label: 'Excitations', type: 'number', default: 2, min: 1, max: 50, step: 1 }], python_handler: 'enr_state_dicts', tags: ['quantum'] }
const enrNstates: NodeTypeDefinition = { id: 'quantum.enr-nstates', name: 'ENR N States', category: 'analysis', icon: 'E#', inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Count', required: false }], params: [{ name: 'dims', label: 'Dims', type: 'text', default: '2,2' }, { name: 'excitations', label: 'Excitations', type: 'number', default: 2, min: 1, max: 50, step: 1 }], python_handler: 'enr_nstates', tags: ['quantum'] }

export function registerQuantumEnr() {
  registerNodeType(enrFock)
  registerNodeType(enrThermalDm)
  registerNodeType(enrDestroy)
  registerNodeType(enrIdentity)
  registerNodeType(enrTensor)
  registerNodeType(enrPtrace)
  registerNodeType(enrStateDicts)
  registerNodeType(enrNstates)
}
