import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const clebschDef: NodeTypeDefinition = {
  id: 'quantum.clebsch', name: 'Clebsch-Gordan', category: 'analysis', icon: 'CG',
  inputs: [],
  outputs: [{ name: 'value', type: 'number', label: 'CG', required: false }],
  params: [
    { name: 'j1', label: 'j\u2081', type: 'number', default: 0.5, min: 0, max: 20, step: 0.5 },
    { name: 'j2', label: 'j\u2082', type: 'number', default: 0.5, min: 0, max: 20, step: 0.5 },
    { name: 'j3', label: 'j\u2083', type: 'number', default: 1, min: 0, max: 20, step: 0.5 },
    { name: 'm1', label: 'm\u2081', type: 'number', default: 0.5, min: -20, max: 20, step: 0.5 },
    { name: 'm2', label: 'm\u2082', type: 'number', default: 0.5, min: -20, max: 20, step: 0.5 },
    { name: 'm3', label: 'm\u2083', type: 'number', default: 1, min: -20, max: 20, step: 0.5 },
  ],
  python_handler: 'clebsch',
  tags: ['quantum'],
}

const convertUnitDef: NodeTypeDefinition = {
  id: 'quantum.convert-unit', name: 'Convert Unit', category: 'utility', icon: '\u21C4',
  inputs: [],
  outputs: [{ name: 'value', type: 'number', label: 'Result', required: false }],
  params: [
    { name: 'value', label: 'Value', type: 'number', default: 1, min: -1e12, max: 1e12, step: 0.1 },
    { name: 'from_unit', label: 'From', type: 'select', default: 'meV', options: [
      { label: 'meV', value: 'meV' }, { label: 'GHz', value: 'GHz' }, { label: 'THz', value: 'THz' },
      { label: 'eV', value: 'eV' }, { label: 'K', value: 'K' }, { label: 'cm\u207B\u00B9', value: 'cm^-1' },
    ] },
    { name: 'to_unit', label: 'To', type: 'select', default: 'GHz', options: [
      { label: 'meV', value: 'meV' }, { label: 'GHz', value: 'GHz' }, { label: 'THz', value: 'THz' },
      { label: 'eV', value: 'eV' }, { label: 'K', value: 'K' }, { label: 'cm\u207B\u00B9', value: 'cm^-1' },
    ] },
  ],
  python_handler: 'convert_unit',
  tags: ['quantum'],
}

const simdiagDef: NodeTypeDefinition = {
  id: 'quantum.simdiag', name: 'Sim. Diag.', category: 'analysis', icon: '\u22C1',
  inputs: [
    { name: 'object_a', type: 'quantum-object', label: 'Op 1', required: true },
    { name: 'object_b', type: 'quantum-object', label: 'Op 2', required: false },
  ],
  outputs: [{ name: 'value', type: 'number', label: 'Eigenvalues', required: false }],
  params: [],
  python_handler: 'simdiag',
  tags: ['quantum'],
}

const ket2dmDef: NodeTypeDefinition = {
  id: 'quantum.ket2dm', name: 'Ket \u2192 DM', category: 'analysis', icon: '|\u27E9\u2192\u03C1',
  inputs: [{ name: 'state', type: 'quantum-object', label: 'Ket', required: true }],
  outputs: [{ name: 'state', type: 'quantum-object', label: 'DM', required: false }],
  params: [],
  python_handler: 'ket2dm',
  tags: ['quantum'],
}

const qptDef: NodeTypeDefinition = {
  id: 'quantum.qpt', name: 'Process Tomography', category: 'analysis', icon: '\u03C7',
  inputs: [{ name: 'operator', type: 'quantum-object', label: 'U', required: true }],
  outputs: [{ name: 'result', type: 'matrix-data', label: '\u03C7', required: false }],
  params: [],
  python_handler: 'qpt',
  tags: ['quantum'],
}

const iteratedFitDef: NodeTypeDefinition = {
  id: 'quantum.iterated-fit', name: 'Iterated Fit', category: 'analysis', icon: '\u2248',
  inputs: [{ name: 'data', type: 'correlation-data', label: 'Data', required: true }],
  outputs: [{ name: 'value', type: 'number', label: 'Fit', required: false }],
  params: [
    { name: 'num_params', label: 'Params', type: 'number', default: 2, min: 2, max: 20, step: 2 },
    { name: 'target_rmse', label: 'RMSE', type: 'number', default: 0.00001, min: 0.0000001, max: 0.1, step: 0.00001 },
    { name: 'n_max', label: 'N max', type: 'number', default: 10, min: 1, max: 50, step: 1 },
  ],
  python_handler: 'iterated_fit',
  tags: ['quantum'],
}

const cliffordGroup: NodeTypeDefinition = {
  id: 'quantum.clifford-group', name: 'Clifford Group', category: 'sources', icon: 'C\u2082\u2084',
  inputs: [],
  outputs: [{ name: 'operators', type: 'quantum-dynamics', label: 'Gates', required: false }],
  params: [],
  python_handler: 'clifford_group',
  tags: ['quantum'],
}

export function registerQuantumUtility() {
  registerNodeType(clebschDef)
  registerNodeType(convertUnitDef)
  registerNodeType(simdiagDef)
  registerNodeType(ket2dmDef)
  registerNodeType(qptDef)
  registerNodeType(iteratedFitDef)
  registerNodeType(cliffordGroup)
}
