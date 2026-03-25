import { NodeTypeDefinition } from '@spectra/graph-engine';

const schur: NodeTypeDefinition = { id: 'scipy/schur', name: 'Schur Decomposition', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'output', label: 'Output Type', type: 'select', default: 'real', options: ['real', 'complex'] }] };

const scipy_bandwidth: NodeTypeDefinition = { id: 'scipy/bandwidth', name: 'Matrix Bandwidth', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [] };

const scipy_block_diag: NodeTypeDefinition = { id: 'scipy/block_diag', name: 'Block Diagonal Matrix', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'in_1', type: 'matrix-data', label: 'Matrix 1', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [] };

const scipy_cholesky: NodeTypeDefinition = { id: 'scipy/cholesky', name: 'Cholesky Decomposition', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'lower', label: 'Lower Triangle', type: 'select', default: 'false', options: ['true', 'false'] }] };

const scipy_circulant: NodeTypeDefinition = { id: 'scipy/circulant', name: 'Circulant Matrix', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'c', type: 'matrix-data', label: 'First Row', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [] };

const scipy_companion: NodeTypeDefinition = { id: 'scipy/companion', name: 'Companion Matrix', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'a', type: 'matrix-data', label: 'Coefficients', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [] };

const scipy_convolution_matrix: NodeTypeDefinition = { id: 'scipy/convolution_matrix', name: 'Convolution Matrix', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'a', type: 'matrix-data', label: 'Vector', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'n', label: 'Size', type: 'number', default: 10 }, { name: 'mode', label: 'Mode', type: 'select', default: 'full', options: ['full', 'same', 'valid'] }] };

const scipy_coshm: NodeTypeDefinition = { id: 'scipy/coshm', name: 'Matrix Hyperbolic Cosine', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [] };

const scipy_cosm: NodeTypeDefinition = { id: 'scipy/cosm', name: 'Matrix Cosine', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [] };

const scipy_det: NodeTypeDefinition = { id: 'scipy/det', name: 'Determinant', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Determinant' }], params: [] };

const scipy_dft: NodeTypeDefinition = { id: 'scipy/dft', name: 'DFT Matrix', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'DFT Matrix' }], params: [{ name: 'n', label: 'Size', type: 'number', default: 4 }, { name: 'scale', label: 'Scale', type: 'select', default: 'sqrtn', options: ['sqrtn', 'sqrtn_inv', 'None'] }] };

const scipy_diagsvd: NodeTypeDefinition = { id: 'scipy/diagsvd', name: 'Diagonal SVD', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 's_values', type: 'matrix-data', label: 'Singular Values', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'M', label: 'Rows', type: 'number', default: 0 }, { name: 'N', label: 'Cols', type: 'number', default: 0 }] };

const scipy_eig: NodeTypeDefinition = { id: 'scipy/eig', name: 'Eigenvalue Decomposition', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues & Vectors' }], params: [] };

const scipy_eigh: NodeTypeDefinition = { id: 'scipy/eigh', name: 'Hermitian Eigenvalue Decomposition', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Hermitian Matrix', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues & Vectors' }], params: [] };

const scipy_eigvals: NodeTypeDefinition = { id: 'scipy/eigvals', name: 'Eigenvalues Only', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues' }], params: [] };

const scipy_eigvalsh: NodeTypeDefinition = { id: 'scipy/eigvalsh', name: 'Hermitian Eigenvalues Only', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Hermitian Matrix', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues' }], params: [] };

const scipy_fiedler: NodeTypeDefinition = { id: 'scipy/fiedler', name: 'Fiedler Matrix', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'a', type: 'matrix-data', label: 'Vector', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [] };

const scipy_fiedler_companion: NodeTypeDefinition = { id: 'scipy/fiedler_companion', name: 'Fiedler Companion Matrix', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'a', type: 'matrix-data', label: 'Vector', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [] };

const scipy_funm: NodeTypeDefinition = { id: 'scipy/funm', name: 'Matrix Function', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'func_name', label: 'Function', type: 'select', default: 'exp', options: ['exp', 'log', 'sqrt', 'cos', 'sin'] }] };

const scipy_hadamard: NodeTypeDefinition = { id: 'scipy/hadamard', name: 'Hadamard Matrix', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Hadamard Matrix' }], params: [{ name: 'n', label: 'Size', type: 'number', default: 4 }] };

export function registerScipyBatchAs() {
  [schur, scipy_bandwidth, scipy_block_diag, scipy_cholesky, scipy_circulant, scipy_companion, scipy_convolution_matrix, scipy_coshm, scipy_cosm, scipy_det, scipy_dft, scipy_diagsvd, scipy_eig, scipy_eigh, scipy_eigvals, scipy_eigvalsh, scipy_fiedler, scipy_fiedler_companion, scipy_funm, scipy_hadamard].forEach(registerNodeType);
}

function registerNodeType(def: NodeTypeDefinition): void {
  // Implementation delegates to node registry
}
