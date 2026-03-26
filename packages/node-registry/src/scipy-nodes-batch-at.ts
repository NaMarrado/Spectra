import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const scipyHankel: NodeTypeDefinition = { id: 'scipy.hankel', name: 'Hankel Matrix', category: 'linear-algebra', icon: 'H', inputs: [{ name: 'c', type: 'matrix-data', label: 'Column', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'r_json', label: 'Last Row', type: 'text', default: '' }], python_handler: 'scipy_hankel', tags: ['mathematics'] }

const scipyHelmert: NodeTypeDefinition = { id: 'scipy.helmert', name: 'Helmert Matrix', category: 'linear-algebra', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'n', label: 'Size', type: 'number', default: 4 }], python_handler: 'scipy_helmert', tags: ['mathematics'] }

const scipyHessenberg: NodeTypeDefinition = { id: 'scipy.hessenberg', name: 'Hessenberg Decomposition', category: 'linear-algebra', icon: 'H', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'H, Q', required: false }], params: [{ name: 'calc_q', label: 'Calc Q', type: 'select', default: 'true', options: [{ label: 'Yes', value: 'true' }, { label: 'No', value: 'false' }] }], python_handler: 'scipy_hessenberg', tags: ['mathematics'] }

const scipyHilbertMatrix: NodeTypeDefinition = { id: 'scipy.hilbert-matrix', name: 'Hilbert Matrix', category: 'linear-algebra', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'n', label: 'Size', type: 'number', default: 4 }], python_handler: 'scipy_hilbert_matrix', tags: ['mathematics'] }

const scipyInv: NodeTypeDefinition = { id: 'scipy.inv', name: 'Matrix Inverse', category: 'linear-algebra', icon: 'I', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Inverse', required: false }], params: [], python_handler: 'scipy_inv', tags: ['mathematics'] }

const scipyInvhilbert: NodeTypeDefinition = { id: 'scipy.invhilbert', name: 'Inverse Hilbert Matrix', category: 'linear-algebra', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'n', label: 'Size', type: 'number', default: 4 }], python_handler: 'scipy_invhilbert', tags: ['mathematics'] }

const scipyInvpascal: NodeTypeDefinition = { id: 'scipy.invpascal', name: 'Inverse Pascal Matrix', category: 'linear-algebra', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'n', label: 'Size', type: 'number', default: 4 }, { name: 'kind', label: 'Kind', type: 'select', default: 'symmetric', options: [{ label: 'Symmetric', value: 'symmetric' }, { label: 'Lower', value: 'lower' }, { label: 'Upper', value: 'upper' }] }], python_handler: 'scipy_invpascal', tags: ['mathematics'] }

const scipyIshermitian: NodeTypeDefinition = { id: 'scipy.ishermitian', name: 'Is Hermitian', category: 'linear-algebra', icon: '?', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [], python_handler: 'scipy_ishermitian', tags: ['mathematics'] }

const scipyIssymmetric: NodeTypeDefinition = { id: 'scipy.issymmetric', name: 'Is Symmetric', category: 'linear-algebra', icon: '?', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [], python_handler: 'scipy_issymmetric', tags: ['mathematics'] }

const scipyKhatriRao: NodeTypeDefinition = { id: 'scipy.khatri-rao', name: 'Khatri-Rao Product', category: 'linear-algebra', icon: 'K', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Product', required: false }], params: [], python_handler: 'scipy_khatri_rao', tags: ['mathematics'] }

const scipyLdl: NodeTypeDefinition = { id: 'scipy.ldl', name: 'LDL Decomposition', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'L, D, perm', required: false }], params: [{ name: 'lower', label: 'Lower', type: 'select', default: 'true', options: [{ label: 'Yes', value: 'true' }, { label: 'No', value: 'false' }] }], python_handler: 'scipy_ldl', tags: ['mathematics'] }

const scipyLeslie: NodeTypeDefinition = { id: 'scipy.leslie', name: 'Leslie Matrix', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'f', type: 'matrix-data', label: 'Fecundity', required: true }, { name: 's', type: 'matrix-data', label: 'Survival', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [], python_handler: 'scipy_leslie', tags: ['mathematics'] }

const scipyLstsq: NodeTypeDefinition = { id: 'scipy.lstsq', name: 'Least Squares Solver', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'a', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'scipy_lstsq', tags: ['mathematics'] }

const scipyNormLinalg: NodeTypeDefinition = { id: 'scipy.norm-linalg', name: 'Matrix Norm', category: 'linear-algebra', icon: 'N', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Norm', required: false }], params: [{ name: 'ord', label: 'Order', type: 'select', default: 'fro', options: [{ label: 'Frobenius', value: 'fro' }, { label: '1', value: '1' }, { label: '2', value: '2' }, { label: 'Inf', value: 'inf' }] }], python_handler: 'scipy_norm_linalg', tags: ['mathematics'] }

const scipyOrdqz: NodeTypeDefinition = { id: 'scipy.ordqz', name: 'Ordered QZ', category: 'linear-algebra', icon: 'Q', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'sort', label: 'Sort', type: 'select', default: 'lhp', options: [{ label: 'LHP', value: 'lhp' }, { label: 'RHP', value: 'rhp' }, { label: 'IUC', value: 'iuc' }, { label: 'OUC', value: 'ouc' }] }], python_handler: 'scipy_ordqz', tags: ['mathematics'] }

const scipyPascal: NodeTypeDefinition = { id: 'scipy.pascal', name: 'Pascal Matrix', category: 'linear-algebra', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'n', label: 'Size', type: 'number', default: 4 }, { name: 'kind', label: 'Kind', type: 'select', default: 'symmetric', options: [{ label: 'Symmetric', value: 'symmetric' }, { label: 'Lower', value: 'lower' }, { label: 'Upper', value: 'upper' }] }], python_handler: 'scipy_pascal', tags: ['mathematics'] }

const scipyPinv: NodeTypeDefinition = { id: 'scipy.pinv', name: 'Pseudo-Inverse', category: 'linear-algebra', icon: 'P', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Pseudo-Inverse', required: false }], params: [], python_handler: 'scipy_pinv', tags: ['mathematics'] }

const scipyPinvh: NodeTypeDefinition = { id: 'scipy.pinvh', name: 'Hermitian Pseudo-Inverse', category: 'linear-algebra', icon: 'P', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Pseudo-Inverse', required: false }], params: [], python_handler: 'scipy_pinvh', tags: ['mathematics'] }

const scipyQr: NodeTypeDefinition = { id: 'scipy.qr', name: 'QR Decomposition', category: 'linear-algebra', icon: 'Q', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Q, R', required: false }], params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'full', options: [{ label: 'Full', value: 'full' }, { label: 'R only', value: 'r' }, { label: 'Economic', value: 'economic' }] }, { name: 'pivoting', label: 'Pivoting', type: 'select', default: 'false', options: [{ label: 'No', value: 'false' }, { label: 'Yes', value: 'true' }] }], python_handler: 'scipy_qr', tags: ['mathematics'] }

const scipyQz: NodeTypeDefinition = { id: 'scipy.qz', name: 'QZ Decomposition', category: 'linear-algebra', icon: 'Q', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'output', label: 'Output', type: 'select', default: 'real', options: [{ label: 'Real', value: 'real' }, { label: 'Complex', value: 'complex' }] }], python_handler: 'scipy_qz', tags: ['mathematics'] }

export function registerScipyBatchAt() {
  registerNodeType(scipyHankel)
  registerNodeType(scipyHelmert)
  registerNodeType(scipyHessenberg)
  registerNodeType(scipyHilbertMatrix)
  registerNodeType(scipyInv)
  registerNodeType(scipyInvhilbert)
  registerNodeType(scipyInvpascal)
  registerNodeType(scipyIshermitian)
  registerNodeType(scipyIssymmetric)
  registerNodeType(scipyKhatriRao)
  registerNodeType(scipyLdl)
  registerNodeType(scipyLeslie)
  registerNodeType(scipyLstsq)
  registerNodeType(scipyNormLinalg)
  registerNodeType(scipyOrdqz)
  registerNodeType(scipyPascal)
  registerNodeType(scipyPinv)
  registerNodeType(scipyPinvh)
  registerNodeType(scipyQr)
  registerNodeType(scipyQz)
}
