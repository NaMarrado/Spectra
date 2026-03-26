import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const sparseCgs: NodeTypeDefinition = { id: 'scipy.sparse-cgs', name: 'Sparse CGS', category: 'linear-algebra', icon: 'C', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iter', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 0.00001 }], python_handler: 'sparse_cgs', tags: ['mathematics'] }

const sparseDiags: NodeTypeDefinition = { id: 'scipy.sparse-diags', name: 'Sparse Diagonals', category: 'linear-algebra', icon: 'D', inputs: [{ name: 'diagonals', type: 'matrix-data', label: 'Diagonals', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'offsets_json', label: 'Offsets', type: 'text', default: '[0]' }, { name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_diags', tags: ['mathematics'] }

const sparseDiagsArray: NodeTypeDefinition = { id: 'scipy.sparse-diags-array', name: 'Sparse Diags Array', category: 'linear-algebra', icon: 'D', inputs: [{ name: 'diagonals', type: 'matrix-data', label: 'Diagonals', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Array', required: false }], params: [{ name: 'offsets_json', label: 'Offsets', type: 'text', default: '[0]' }, { name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_diags_array', tags: ['mathematics'] }

const sparseExpm: NodeTypeDefinition = { id: 'scipy.sparse-expm', name: 'Sparse Matrix Exp', category: 'linear-algebra', icon: 'e', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'exp(M)', required: false }], params: [], python_handler: 'sparse_expm', tags: ['mathematics', 'quantum'] }

const sparseExpmMultiply: NodeTypeDefinition = { id: 'scipy.sparse-expm-multiply', name: 'Sparse exp(A)*B', category: 'linear-algebra', icon: 'e', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'exp(A)*B', required: false }], params: [], python_handler: 'sparse_expm_multiply', tags: ['mathematics', 'quantum'] }

const sparseEye: NodeTypeDefinition = { id: 'scipy.sparse-eye', name: 'Sparse Identity', category: 'linear-algebra', icon: 'I', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'm', label: 'Rows', type: 'number', default: 4 }, { name: 'n', label: 'Cols', type: 'number', default: 0 }, { name: 'k', label: 'Diagonal', type: 'number', default: 0 }, { name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_eye', tags: ['mathematics'] }

const sparseEyeArray: NodeTypeDefinition = { id: 'scipy.sparse-eye-array', name: 'Sparse Identity Array', category: 'linear-algebra', icon: 'I', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Array', required: false }], params: [{ name: 'm', label: 'Rows', type: 'number', default: 4 }, { name: 'n', label: 'Cols', type: 'number', default: 0 }, { name: 'k', label: 'Diagonal', type: 'number', default: 0 }], python_handler: 'sparse_eye_array', tags: ['mathematics'] }

const sparseFactorized: NodeTypeDefinition = { id: 'scipy.sparse-factorized', name: 'Sparse Factorized', category: 'linear-algebra', icon: 'F', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Factorized', required: false }], params: [], python_handler: 'sparse_factorized', tags: ['mathematics'] }

const sparseFind: NodeTypeDefinition = { id: 'scipy.sparse-find', name: 'Sparse Find Nonzero', category: 'linear-algebra', icon: 'F', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Nonzero', required: false }], params: [], python_handler: 'sparse_find', tags: ['mathematics'] }

const sparseGcrotmk: NodeTypeDefinition = { id: 'scipy.sparse-gcrotmk', name: 'Sparse GCROT(m,k)', category: 'linear-algebra', icon: 'G', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iter', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 0.00001 }], python_handler: 'sparse_gcrotmk', tags: ['mathematics'] }

const sparseGmres: NodeTypeDefinition = { id: 'scipy.sparse-gmres', name: 'Sparse GMRES', category: 'linear-algebra', icon: 'G', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iter', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 0.00001 }, { name: 'restart', label: 'Restart', type: 'number', default: 20 }], python_handler: 'sparse_gmres', tags: ['mathematics'] }

const sparseHstack: NodeTypeDefinition = { id: 'scipy.sparse-hstack', name: 'Sparse HStack', category: 'linear-algebra', icon: 'H', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Stacked', required: false }], params: [{ name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_hstack', tags: ['mathematics'] }

const sparseIdentity: NodeTypeDefinition = { id: 'scipy.sparse-identity', name: 'Sparse Identity', category: 'linear-algebra', icon: 'I', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Identity', required: false }], params: [{ name: 'n', label: 'Size', type: 'number', default: 4 }, { name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_identity', tags: ['mathematics'] }

const sparseInv: NodeTypeDefinition = { id: 'scipy.sparse-inv', name: 'Sparse Inverse', category: 'linear-algebra', icon: 'I', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Inverse', required: false }], params: [], python_handler: 'sparse_inv', tags: ['mathematics'] }

const sparseKron: NodeTypeDefinition = { id: 'scipy.sparse-kron', name: 'Sparse Kronecker', category: 'linear-algebra', icon: 'K', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Product', required: false }], params: [{ name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_kron', tags: ['mathematics', 'quantum'] }

const sparseKronsum: NodeTypeDefinition = { id: 'scipy.sparse-kronsum', name: 'Sparse Kronecker Sum', category: 'linear-algebra', icon: 'K', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sum', required: false }], params: [{ name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_kronsum', tags: ['mathematics'] }

const sparseLgmres: NodeTypeDefinition = { id: 'scipy.sparse-lgmres', name: 'Sparse LGMRES', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iter', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 0.00001 }], python_handler: 'sparse_lgmres', tags: ['mathematics'] }

const sparseLobpcg: NodeTypeDefinition = { id: 'scipy.sparse-lobpcg', name: 'Sparse LOBPCG', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues', required: false }], params: [{ name: 'k', label: 'Num Eigenvalues', type: 'number', default: 3 }], python_handler: 'sparse_lobpcg', tags: ['mathematics'] }

const sparseLsmr: NodeTypeDefinition = { id: 'scipy.sparse-lsmr', name: 'Sparse LSMR', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iter', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 0.00001 }], python_handler: 'sparse_lsmr', tags: ['mathematics'] }

const sparseLsqr: NodeTypeDefinition = { id: 'scipy.sparse-lsqr', name: 'Sparse LSQR', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iter', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 0.00001 }], python_handler: 'sparse_lsqr', tags: ['mathematics'] }

export function registerScipyBatchAw() {
  registerNodeType(sparseCgs)
  registerNodeType(sparseDiags)
  registerNodeType(sparseDiagsArray)
  registerNodeType(sparseExpm)
  registerNodeType(sparseExpmMultiply)
  registerNodeType(sparseEye)
  registerNodeType(sparseEyeArray)
  registerNodeType(sparseFactorized)
  registerNodeType(sparseFind)
  registerNodeType(sparseGcrotmk)
  registerNodeType(sparseGmres)
  registerNodeType(sparseHstack)
  registerNodeType(sparseIdentity)
  registerNodeType(sparseInv)
  registerNodeType(sparseKron)
  registerNodeType(sparseKronsum)
  registerNodeType(sparseLgmres)
  registerNodeType(sparseLobpcg)
  registerNodeType(sparseLsmr)
  registerNodeType(sparseLsqr)
}
