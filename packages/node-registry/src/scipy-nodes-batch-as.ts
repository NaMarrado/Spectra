import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const schur: NodeTypeDefinition = { id: 'scipy.schur', name: 'Schur Decomposition', category: 'linear-algebra', icon: 'S', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'output', label: 'Output', type: 'select', default: 'real', options: [{ label: 'Real', value: 'real' }, { label: 'Complex', value: 'complex' }] }], python_handler: 'schur', tags: ['mathematics', 'quantum'] }

const scipyBandwidth: NodeTypeDefinition = { id: 'scipy.bandwidth', name: 'Matrix Bandwidth', category: 'linear-algebra', icon: 'B', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Bandwidth', required: false }], params: [], python_handler: 'scipy_bandwidth', tags: ['mathematics'] }

const scipyBlockDiag: NodeTypeDefinition = { id: 'scipy.block-diag', name: 'Block Diagonal', category: 'linear-algebra', icon: 'B', inputs: [{ name: 'in_1', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Block Diagonal', required: false }], params: [], python_handler: 'scipy_block_diag', tags: ['mathematics'] }

const scipyCholesky: NodeTypeDefinition = { id: 'scipy.cholesky', name: 'Cholesky Decomposition', category: 'linear-algebra', icon: 'C', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'L', required: false }], params: [{ name: 'lower', label: 'Lower', type: 'select', default: 'false', options: [{ label: 'No', value: 'false' }, { label: 'Yes', value: 'true' }] }], python_handler: 'scipy_cholesky', tags: ['mathematics'] }

const scipyCirculant: NodeTypeDefinition = { id: 'scipy.circulant', name: 'Circulant Matrix', category: 'linear-algebra', icon: 'C', inputs: [{ name: 'c', type: 'matrix-data', label: 'Column', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [], python_handler: 'scipy_circulant', tags: ['mathematics'] }

const scipyCompanion: NodeTypeDefinition = { id: 'scipy.companion', name: 'Companion Matrix', category: 'linear-algebra', icon: 'C', inputs: [{ name: 'a', type: 'matrix-data', label: 'Coefficients', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [], python_handler: 'scipy_companion', tags: ['mathematics'] }

const scipyConvolutionMatrix: NodeTypeDefinition = { id: 'scipy.convolution-matrix', name: 'Convolution Matrix', category: 'linear-algebra', icon: '*', inputs: [{ name: 'a', type: 'matrix-data', label: 'Vector', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'n', label: 'Size', type: 'number', default: 10 }, { name: 'mode', label: 'Mode', type: 'select', default: 'full', options: [{ label: 'Full', value: 'full' }, { label: 'Valid', value: 'valid' }, { label: 'Same', value: 'same' }] }], python_handler: 'scipy_convolution_matrix', tags: ['mathematics'] }

const scipyCoshm: NodeTypeDefinition = { id: 'scipy.coshm', name: 'Matrix Cosh', category: 'linear-algebra', icon: 'ch', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'cosh(M)', required: false }], params: [], python_handler: 'scipy_coshm', tags: ['mathematics'] }

const scipyCosm: NodeTypeDefinition = { id: 'scipy.cosm', name: 'Matrix Cosine', category: 'linear-algebra', icon: 'co', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'cos(M)', required: false }], params: [], python_handler: 'scipy_cosm', tags: ['mathematics'] }

const scipyDet: NodeTypeDefinition = { id: 'scipy.det', name: 'Determinant', category: 'linear-algebra', icon: 'D', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'number', label: 'det(M)', required: false }], params: [], python_handler: 'scipy_det', tags: ['mathematics'] }

const scipyDft: NodeTypeDefinition = { id: 'scipy.dft', name: 'DFT Matrix', category: 'linear-algebra', icon: 'D', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 4 }], python_handler: 'scipy_dft', tags: ['mathematics'] }

const scipyDiagsvd: NodeTypeDefinition = { id: 'scipy.diagsvd', name: 'Construct SVD Sigma', category: 'linear-algebra', icon: 'S', inputs: [{ name: 's_values', type: 'matrix-data', label: 'Singular Values', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sigma', required: false }], params: [{ name: 'M', label: 'Rows', type: 'number', default: 4 }, { name: 'N', label: 'Cols', type: 'number', default: 4 }], python_handler: 'scipy_diagsvd', tags: ['mathematics'] }

const scipyEig: NodeTypeDefinition = { id: 'scipy.eig', name: 'Eigenvalue Decomposition', category: 'linear-algebra', icon: 'λ', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues', required: false }], params: [], python_handler: 'scipy_eig', tags: ['mathematics', 'quantum'] }

const scipyEigh: NodeTypeDefinition = { id: 'scipy.eigh', name: 'Hermitian Eigenvalue', category: 'linear-algebra', icon: 'λ', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues', required: false }], params: [], python_handler: 'scipy_eigh', tags: ['mathematics', 'quantum'] }

const scipyEigvals: NodeTypeDefinition = { id: 'scipy.eigvals', name: 'Eigenvalues Only', category: 'linear-algebra', icon: 'λ', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Eigenvalues', required: false }], params: [], python_handler: 'scipy_eigvals', tags: ['mathematics'] }

const scipyEigvalsh: NodeTypeDefinition = { id: 'scipy.eigvalsh', name: 'Hermitian Eigenvalues Only', category: 'linear-algebra', icon: 'λ', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Eigenvalues', required: false }], params: [], python_handler: 'scipy_eigvalsh', tags: ['mathematics'] }

const scipyFiedler: NodeTypeDefinition = { id: 'scipy.fiedler', name: 'Fiedler Matrix', category: 'linear-algebra', icon: 'F', inputs: [{ name: 'a', type: 'matrix-data', label: 'Vector', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [], python_handler: 'scipy_fiedler', tags: ['mathematics'] }

const scipyFiedlerCompanion: NodeTypeDefinition = { id: 'scipy.fiedler-companion', name: 'Fiedler Companion', category: 'linear-algebra', icon: 'F', inputs: [{ name: 'a', type: 'matrix-data', label: 'Vector', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [], python_handler: 'scipy_fiedler_companion', tags: ['mathematics'] }

const scipyFunm: NodeTypeDefinition = { id: 'scipy.funm', name: 'Matrix Function', category: 'linear-algebra', icon: 'f', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'f(M)', required: false }], params: [{ name: 'func_name', label: 'Function', type: 'select', default: 'exp', options: [{ label: 'Exp', value: 'exp' }, { label: 'Log', value: 'log' }, { label: 'Sqrt', value: 'sqrt' }, { label: 'Cos', value: 'cos' }, { label: 'Sin', value: 'sin' }] }], python_handler: 'scipy_funm', tags: ['mathematics', 'quantum'] }

const scipyHadamard: NodeTypeDefinition = { id: 'scipy.hadamard', name: 'Hadamard Matrix', category: 'linear-algebra', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'n', label: 'Size', type: 'number', default: 4 }], python_handler: 'scipy_hadamard', tags: ['mathematics', 'quantum'] }

export function registerScipyBatchAs() {
  registerNodeType(schur)
  registerNodeType(scipyBandwidth)
  registerNodeType(scipyBlockDiag)
  registerNodeType(scipyCholesky)
  registerNodeType(scipyCirculant)
  registerNodeType(scipyCompanion)
  registerNodeType(scipyConvolutionMatrix)
  registerNodeType(scipyCoshm)
  registerNodeType(scipyCosm)
  registerNodeType(scipyDet)
  registerNodeType(scipyDft)
  registerNodeType(scipyDiagsvd)
  registerNodeType(scipyEig)
  registerNodeType(scipyEigh)
  registerNodeType(scipyEigvals)
  registerNodeType(scipyEigvalsh)
  registerNodeType(scipyFiedler)
  registerNodeType(scipyFiedlerCompanion)
  registerNodeType(scipyFunm)
  registerNodeType(scipyHadamard)
}
