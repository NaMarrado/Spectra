import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const cvCorrMatrix: NodeTypeDefinition = { id: 'quantum.cv-correlation-matrix', name: 'CV Corr Matrix', category: 'analysis', icon: 'CM', inputs: [{ name: 'object_a', type: 'quantum-object', label: 'Op 1', required: true }, { name: 'state', type: 'quantum-object', label: '\u03C1', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [], python_handler: 'cv_correlation_matrix', tags: ['quantum'] }
const cvCorrField: NodeTypeDefinition = { id: 'quantum.cv-corr-field', name: 'CV Field Corr', category: 'analysis', icon: 'CF', inputs: [{ name: 'operator_a', type: 'quantum-object', label: 'a\u2081', required: true }, { name: 'operator_b', type: 'quantum-object', label: 'a\u2082', required: true }, { name: 'state', type: 'quantum-object', label: '\u03C1', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [], python_handler: 'cv_corr_field', tags: ['quantum'] }
const cvCorrQuad: NodeTypeDefinition = { id: 'quantum.cv-corr-quadrature', name: 'CV Quadrature Corr', category: 'analysis', icon: 'CQ', inputs: [{ name: 'operator_a', type: 'quantum-object', label: 'a\u2081', required: true }, { name: 'operator_b', type: 'quantum-object', label: 'a\u2082', required: true }, { name: 'state', type: 'quantum-object', label: '\u03C1', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [], python_handler: 'cv_corr_quadrature', tags: ['quantum'] }
const cvCovariance: NodeTypeDefinition = { id: 'quantum.cv-covariance', name: 'CV Covariance', category: 'analysis', icon: '\u03A3cv', inputs: [{ name: 'object_a', type: 'quantum-object', label: 'Op 1', required: true }, { name: 'state', type: 'quantum-object', label: '\u03C1', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'symmetrized', label: 'Symmetrized', type: 'select', default: 'true', options: [{ label: 'Yes', value: 'true' }, { label: 'No', value: 'false' }] }], python_handler: 'cv_covariance', tags: ['quantum'] }
const wignerCov: NodeTypeDefinition = { id: 'quantum.wigner-cov-matrix', name: 'Wigner Cov Matrix', category: 'analysis', icon: 'W\u03A3', inputs: [{ name: 'operator_a', type: 'quantum-object', label: 'a\u2081', required: false }, { name: 'operator_b', type: 'quantum-object', label: 'a\u2082', required: false }, { name: 'state', type: 'quantum-object', label: '\u03C1', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [], python_handler: 'wigner_cov_matrix', tags: ['quantum'] }
const wignerTransform: NodeTypeDefinition = { id: 'quantum.wigner-transform', name: 'Wigner Transform', category: 'analysis', icon: 'WT', inputs: [{ name: 'state', type: 'quantum-object', label: '\u03C8', required: true }], outputs: [{ name: 'wigner', type: 'wigner-data', label: 'W', required: false }], params: [{ name: 'j', label: 'j', type: 'number', default: 0.5, min: 0.5, max: 10, step: 0.5 }, { name: 'steps', label: 'Steps', type: 'number', default: 50, min: 10, max: 500, step: 10 }], python_handler: 'wigner_transform', tags: ['quantum'] }

export function registerQuantumCv() {
  registerNodeType(cvCorrMatrix)
  registerNodeType(cvCorrField)
  registerNodeType(cvCorrQuad)
  registerNodeType(cvCovariance)
  registerNodeType(wignerCov)
  registerNodeType(wignerTransform)
}
