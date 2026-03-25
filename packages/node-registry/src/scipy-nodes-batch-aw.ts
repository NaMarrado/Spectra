import { registerNodeType, NodeTypeDefinition } from './registry';

const sparseCgs: NodeTypeDefinition = { id: 'scipy/sparse_cgs', label: 'Sparse CGS Solver', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Sparse Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution Vector' }], params: [{ name: 'maxiter', type: 'number', label: 'Max Iterations', default: 1000 }, { name: 'tol', type: 'number', label: 'Tolerance', default: 1e-5 }] };

const sparseDiags: NodeTypeDefinition = { id: 'scipy/sparse_diags', label: 'Sparse Diagonals', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'diagonals', type: 'matrix-data', label: 'Diagonal Arrays', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sparse Matrix' }], params: [{ name: 'offsets_json', type: 'text', label: 'Offsets (JSON)', default: '[]' }, { name: 'format', type: 'select', label: 'Format', default: 'csr' }] };

const sparseDiagsArray: NodeTypeDefinition = { id: 'scipy/sparse_diags_array', label: 'Sparse Diags Array', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'diagonals', type: 'matrix-data', label: 'Diagonal Arrays', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sparse Array' }], params: [{ name: 'offsets_json', type: 'text', label: 'Offsets (JSON)', default: '[]' }, { name: 'format', type: 'select', label: 'Format', default: 'csr' }] };

const sparseExpm: NodeTypeDefinition = { id: 'scipy/sparse_expm', label: 'Sparse Matrix Exponential', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Sparse Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'exp(Matrix)' }], params: [] };

const sparseExpmMultiply: NodeTypeDefinition = { id: 'scipy/sparse_expm_multiply', label: 'Sparse Expm Multiply', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Sparse Matrix A', required: true }, { name: 'B', type: 'matrix-data', label: 'Matrix/Vector B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'exp(A)*B' }], params: [] };

const sparseEye: NodeTypeDefinition = { id: 'scipy/sparse_eye', label: 'Sparse Identity', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Identity Matrix' }], params: [{ name: 'm', type: 'number', label: 'Rows', default: 4 }, { name: 'n', type: 'number', label: 'Columns', default: 4 }, { name: 'k', type: 'number', label: 'Diagonal Offset', default: 0 }, { name: 'format', type: 'select', label: 'Format', default: 'csr' }] };

const sparseEyeArray: NodeTypeDefinition = { id: 'scipy/sparse_eye_array', label: 'Sparse Identity Array', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Identity Array' }], params: [{ name: 'm', type: 'number', label: 'Rows', default: 4 }, { name: 'n', type: 'number', label: 'Columns', default: 4 }, { name: 'k', type: 'number', label: 'Diagonal Offset', default: 0 }, { name: 'format', type: 'select', label: 'Format', default: 'csr' }] };

const sparseFactorized: NodeTypeDefinition = { id: 'scipy/sparse_factorized', label: 'Sparse Factorized Solve', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Sparse Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution Vector' }], params: [] };

const sparseFind: NodeTypeDefinition = { id: 'scipy/sparse_find', label: 'Sparse Find', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Sparse Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Non-zero Elements' }], params: [] };

const sparseGcrotmk: NodeTypeDefinition = { id: 'scipy/sparse_gcrotmk', label: 'Sparse GCROTMK Solver', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Sparse Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution Vector' }], params: [{ name: 'maxiter', type: 'number', label: 'Max Iterations', default: 1000 }, { name: 'tol', type: 'number', label: 'Tolerance', default: 1e-5 }] };

const sparseGmres: NodeTypeDefinition = { id: 'scipy/sparse_gmres', label: 'Sparse GMRES Solver', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Sparse Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution Vector' }], params: [{ name: 'maxiter', type: 'number', label: 'Max Iterations', default: 1000 }, { name: 'tol', type: 'number', label: 'Tolerance', default: 1e-5 }, { name: 'restart', type: 'number', label: 'Restart', default: 20 }] };

const sparseHstack: NodeTypeDefinition = { id: 'scipy/sparse_hstack', label: 'Sparse Horizontal Stack', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'B', type: 'matrix-data', label: 'Matrix B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Stacked Matrix' }], params: [{ name: 'format', type: 'select', label: 'Format', default: 'csr' }] };

const sparseIdentity: NodeTypeDefinition = { id: 'scipy/sparse_identity', label: 'Sparse Identity', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Identity Matrix' }], params: [{ name: 'n', type: 'number', label: 'Size', default: 4 }, { name: 'format', type: 'select', label: 'Format', default: 'csr' }] };

const sparseInv: NodeTypeDefinition = { id: 'scipy/sparse_inv', label: 'Sparse Matrix Inverse', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Sparse Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Inverse Matrix' }], params: [] };

const sparseKron: NodeTypeDefinition = { id: 'scipy/sparse_kron', label: 'Sparse Kronecker', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'B', type: 'matrix-data', label: 'Matrix B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Kronecker Product' }], params: [{ name: 'format', type: 'select', label: 'Format', default: 'csr' }] };

const sparseKronsum: NodeTypeDefinition = { id: 'scipy/sparse_kronsum', label: 'Sparse Kronecker Sum', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'B', type: 'matrix-data', label: 'Matrix B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Kronecker Sum' }], params: [{ name: 'format', type: 'select', label: 'Format', default: 'csr' }] };

const sparseLgmres: NodeTypeDefinition = { id: 'scipy/sparse_lgmres', label: 'Sparse LGMRES Solver', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Sparse Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution Vector' }], params: [{ name: 'maxiter', type: 'number', label: 'Max Iterations', default: 1000 }, { name: 'tol', type: 'number', label: 'Tolerance', default: 1e-5 }] };

const sparseLobpcg: NodeTypeDefinition = { id: 'scipy/sparse_lobpcg', label: 'Sparse LOBPCG Eigensolver', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Sparse Matrix A', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues & Eigenvectors' }], params: [{ name: 'k', type: 'number', label: 'Number of Eigenvalues', default: 3 }] };

const sparseLsmr: NodeTypeDefinition = { id: 'scipy/sparse_lsmr', label: 'Sparse LSMR Solver', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Sparse Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution Vector' }], params: [{ name: 'maxiter', type: 'number', label: 'Max Iterations', default: 1000 }, { name: 'tol', type: 'number', label: 'Tolerance', default: 1e-5 }] };

const sparseLsqr: NodeTypeDefinition = { id: 'scipy/sparse_lsqr', label: 'Sparse LSQR Solver', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ name: 'A', type: 'matrix-data', label: 'Sparse Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution Vector' }], params: [{ name: 'maxiter', type: 'number', label: 'Max Iterations', default: 1000 }, { name: 'tol', type: 'number', label: 'Tolerance', default: 1e-5 }] };

export function registerScipyBatchAw() {
  registerNodeType(sparseCgs);
  registerNodeType(sparseDiags);
  registerNodeType(sparseDiagsArray);
  registerNodeType(sparseExpm);
  registerNodeType(sparseExpmMultiply);
  registerNodeType(sparseEye);
  registerNodeType(sparseEyeArray);
  registerNodeType(sparseFactorized);
  registerNodeType(sparseFind);
  registerNodeType(sparseGcrotmk);
  registerNodeType(sparseGmres);
  registerNodeType(sparseHstack);
  registerNodeType(sparseIdentity);
  registerNodeType(sparseInv);
  registerNodeType(sparseKron);
  registerNodeType(sparseKronsum);
  registerNodeType(sparseLgmres);
  registerNodeType(sparseLobpcg);
  registerNodeType(sparseLsmr);
  registerNodeType(sparseLsqr);
}
