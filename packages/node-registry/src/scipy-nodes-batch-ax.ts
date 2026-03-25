import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const sparseMatrixPower: NodeTypeDefinition = { id: 'scipy.sparse-matrix-power', name: 'Sparse Matrix Power', category: 'solvers', icon: '²', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'n', label: 'Power', type: 'number', default: 2 }], python_handler: 'sparse_matrix_power', tags: ['scipy', 'numpy'] }

const sparseMinres: NodeTypeDefinition = { id: 'scipy.sparse-minres', name: 'MINRES Solver', category: 'solvers', icon: '⇄', inputs: [{ name: 'A', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iterations', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 1e-5 }], python_handler: 'sparse_minres', tags: ['scipy', 'numpy'] }

const sparseNorm: NodeTypeDefinition = { id: 'scipy.sparse-norm', name: 'Sparse Matrix Norm', category: 'analysis', icon: '‖', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Norm Value', required: false }], params: [{ name: 'ord', label: 'Norm Order', type: 'select', default: 'fro' }], python_handler: 'sparse_norm', tags: ['scipy', 'numpy'] }

const sparseOnenormest: NodeTypeDefinition = { id: 'scipy.sparse-onenormest', name: 'One Norm Estimate', category: 'analysis', icon: '‖', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Estimate Vectors', required: false }], params: [], python_handler: 'sparse_onenormest', tags: ['scipy', 'numpy'] }

const sparseQmr: NodeTypeDefinition = { id: 'scipy.sparse-qmr', name: 'QMR Solver', category: 'solvers', icon: '⇄', inputs: [{ name: 'A', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iterations', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 1e-5 }], python_handler: 'sparse_qmr', tags: ['scipy', 'numpy'] }

const sparseRandom: NodeTypeDefinition = { id: 'scipy.sparse-random', name: 'Random Sparse Matrix', category: 'utility', icon: '⊡', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sparse Matrix', required: false }], params: [{ name: 'm', label: 'Rows', type: 'number', default: 10 }, { name: 'n', label: 'Columns', type: 'number', default: 10 }, { name: 'density', label: 'Density', type: 'number', default: 0.1 }, { name: 'format', label: 'Format', type: 'select', default: 'csr' }, { name: 'seed', label: 'Random Seed', type: 'number', default: 0 }], python_handler: 'sparse_random', tags: ['scipy', 'numpy'] }

const sparseRandomArray: NodeTypeDefinition = { id: 'scipy.sparse-random-array', name: 'Random Sparse Array', category: 'utility', icon: '⊡', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sparse Array', required: false }], params: [{ name: 'm', label: 'Rows', type: 'number', default: 10 }, { name: 'n', label: 'Columns', type: 'number', default: 10 }, { name: 'density', label: 'Density', type: 'number', default: 0.1 }, { name: 'format', label: 'Format', type: 'select', default: 'csr' }, { name: 'seed', label: 'Random Seed', type: 'number', default: 0 }], python_handler: 'sparse_random_array', tags: ['scipy', 'numpy'] }

const sparseSpilu: NodeTypeDefinition = { id: 'scipy.sparse-spilu', name: 'Sparse ILU Factorization', category: 'solvers', icon: '∟', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'ILU Factorization', required: false }], params: [{ name: 'drop_tol', label: 'Drop Tolerance', type: 'number', default: 1e-4 }], python_handler: 'sparse_spilu', tags: ['scipy', 'numpy'] }

const sparseSplu: NodeTypeDefinition = { id: 'scipy.sparse-splu', name: 'Sparse LU Factorization', category: 'solvers', icon: '∟', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'LU Factorization', required: false }], params: [], python_handler: 'sparse_splu', tags: ['scipy', 'numpy'] }

const sparseSpsolveTriangular: NodeTypeDefinition = { id: 'scipy.sparse-spsolve-triangular', name: 'Sparse Triangular Solver', category: 'solvers', icon: '⇄', inputs: [{ name: 'A', type: 'matrix-data', label: 'Triangular Matrix', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'lower', label: 'Lower Triangular', type: 'select', default: 'true' }], python_handler: 'sparse_spsolve_triangular', tags: ['scipy', 'numpy'] }

const sparseSvds: NodeTypeDefinition = { id: 'scipy.sparse-svds', name: 'Sparse SVD', category: 'analysis', icon: 'U', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'SVD Components', required: false }], params: [{ name: 'k', label: 'Number of Components', type: 'number', default: 6 }, { name: 'which', label: 'Which', type: 'select', default: 'LM' }], python_handler: 'sparse_svds', tags: ['scipy', 'numpy'] }

const sparseTfqmr: NodeTypeDefinition = { id: 'scipy.sparse-tfqmr', name: 'TFQMR Solver', category: 'solvers', icon: '⇄', inputs: [{ name: 'A', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'b', type: 'matrix-data', label: 'Vector b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iterations', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 1e-5 }], python_handler: 'sparse_tfqmr', tags: ['scipy', 'numpy'] }

const sparseTril: NodeTypeDefinition = { id: 'scipy.sparse-tril', name: 'Sparse Lower Triangle', category: 'utility', icon: '◢', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Lower Triangle', required: false }], params: [{ name: 'k', label: 'Diagonal Offset', type: 'number', default: 0 }, { name: 'format', label: 'Format', type: 'select', default: 'csr' }], python_handler: 'sparse_tril', tags: ['scipy', 'numpy'] }

const sparseTriu: NodeTypeDefinition = { id: 'scipy.sparse-triu', name: 'Sparse Upper Triangle', category: 'utility', icon: '◣', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Upper Triangle', required: false }], params: [{ name: 'k', label: 'Diagonal Offset', type: 'number', default: 0 }, { name: 'format', label: 'Format', type: 'select', default: 'csr' }], python_handler: 'sparse_triu', tags: ['scipy', 'numpy'] }

const sparseVstack: NodeTypeDefinition = { id: 'scipy.sparse-vstack', name: 'Sparse Vertical Stack', category: 'utility', icon: '⊞', inputs: [{ name: 'A', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'B', type: 'matrix-data', label: 'Matrix B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Stacked', required: false }], params: [], python_handler: 'sparse_vstack', tags: ['scipy', 'numpy'] }

const spatialBraycurtis: NodeTypeDefinition = { id: 'scipy.spatial-braycurtis', name: 'Bray-Curtis Distance', category: 'analysis', icon: '↔', inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector u', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_braycurtis', tags: ['scipy'] }

const spatialCanberra: NodeTypeDefinition = { id: 'scipy.spatial-canberra', name: 'Canberra Distance', category: 'analysis', icon: '↔', inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector u', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_canberra', tags: ['scipy'] }

const spatialCdist: NodeTypeDefinition = { id: 'scipy.spatial-cdist', name: 'Pairwise Distances', category: 'analysis', icon: '⊡', inputs: [{ name: 'A', type: 'matrix-data', label: 'Points A', required: true }, { name: 'B', type: 'matrix-data', label: 'Points B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Distance Matrix', required: false }], params: [{ name: 'metric', label: 'Metric', type: 'select', default: 'euclidean' }], python_handler: 'spatial_cdist', tags: ['scipy'] }

const spatialChebyshev: NodeTypeDefinition = { id: 'scipy.spatial-chebyshev', name: 'Chebyshev Distance', category: 'analysis', icon: '↔', inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector u', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_chebyshev', tags: ['scipy'] }

const spatialCityblock: NodeTypeDefinition = { id: 'scipy.spatial-cityblock', name: 'City Block Distance', category: 'analysis', icon: '↔', inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector u', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_cityblock', tags: ['scipy'] }

export function registerScipyBatchAx() {
  registerNodeType(sparseMatrixPower)
  registerNodeType(sparseMinres)
  registerNodeType(sparseNorm)
  registerNodeType(sparseOnenormest)
  registerNodeType(sparseQmr)
  registerNodeType(sparseRandom)
  registerNodeType(sparseRandomArray)
  registerNodeType(sparseSpilu)
  registerNodeType(sparseSplu)
  registerNodeType(sparseSpsolveTriangular)
  registerNodeType(sparseSvds)
  registerNodeType(sparseTfqmr)
  registerNodeType(sparseTril)
  registerNodeType(sparseTriu)
  registerNodeType(sparseVstack)
  registerNodeType(spatialBraycurtis)
  registerNodeType(spatialCanberra)
  registerNodeType(spatialCdist)
  registerNodeType(spatialChebyshev)
  registerNodeType(spatialCityblock)
}
