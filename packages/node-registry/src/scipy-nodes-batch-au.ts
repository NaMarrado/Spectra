import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

// ── linalg ──

const scipyRq: NodeTypeDefinition = { id: 'scipy.rq', name: 'RQ Decomposition', category: 'solvers', icon: 'RQ', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'R & Q', required: false }], params: [], python_handler: 'scipy_rq', tags: ['scipy', 'numpy'] }

const scipySignm: NodeTypeDefinition = { id: 'scipy.signm', name: 'Matrix Sign', category: 'solvers', icon: 'sgn', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sign', required: false }], params: [], python_handler: 'scipy_signm', tags: ['scipy', 'numpy'] }

const scipySinhm: NodeTypeDefinition = { id: 'scipy.sinhm', name: 'Matrix Sinh', category: 'solvers', icon: 'sinh', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sinh', required: false }], params: [], python_handler: 'scipy_sinhm', tags: ['scipy', 'numpy'] }

const scipySinm: NodeTypeDefinition = { id: 'scipy.sinm', name: 'Matrix Sin', category: 'solvers', icon: 'sin', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sin', required: false }], params: [], python_handler: 'scipy_sinm', tags: ['scipy', 'numpy'] }

const scipySolve: NodeTypeDefinition = { id: 'scipy.solve', name: 'Linear Solve', category: 'solvers', icon: 'Ax=b', inputs: [{ name: 'a', type: 'matrix-data', label: 'A Matrix', required: true }, { name: 'b', type: 'matrix-data', label: 'B Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'assume_a', label: 'Matrix Type', type: 'select', default: 'gen', options: [{ label: 'General', value: 'gen' }, { label: 'Symmetric', value: 'sym' }, { label: 'Hermitian', value: 'her' }, { label: 'Positive Definite', value: 'pos' }] }], python_handler: 'scipy_solve', tags: ['scipy', 'numpy'] }

const scipySolveTriangular: NodeTypeDefinition = { id: 'scipy.solve-triangular', name: 'Triangular Solve', category: 'solvers', icon: 'Tri', inputs: [{ name: 'a', type: 'matrix-data', label: 'A Matrix', required: true }, { name: 'b', type: 'matrix-data', label: 'B Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'lower', label: 'Lower Triangular', type: 'select', default: 'true', options: [{ label: 'True', value: 'true' }, { label: 'False', value: 'false' }] }], python_handler: 'scipy_solve_triangular', tags: ['scipy', 'numpy'] }

const scipySvd: NodeTypeDefinition = { id: 'scipy.svd', name: 'SVD Decomposition', category: 'solvers', icon: 'SVD', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'U, S, Vh', required: false }], params: [{ name: 'full_matrices', label: 'Full Matrices', type: 'select', default: 'true', options: [{ label: 'True', value: 'true' }, { label: 'False', value: 'false' }] }], python_handler: 'scipy_svd', tags: ['scipy', 'numpy'] }

const scipySvdvals: NodeTypeDefinition = { id: 'scipy.svdvals', name: 'SVD Values', category: 'solvers', icon: 'σ', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Singular Values', required: false }], params: [], python_handler: 'scipy_svdvals', tags: ['scipy', 'numpy'] }

const scipyTanhm: NodeTypeDefinition = { id: 'scipy.tanhm', name: 'Matrix Tanh', category: 'solvers', icon: 'tanh', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Tanh', required: false }], params: [], python_handler: 'scipy_tanhm', tags: ['scipy', 'numpy'] }

const scipyTanm: NodeTypeDefinition = { id: 'scipy.tanm', name: 'Matrix Tan', category: 'solvers', icon: 'tan', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Tan', required: false }], params: [], python_handler: 'scipy_tanm', tags: ['scipy', 'numpy'] }

const scipyToeplitz: NodeTypeDefinition = { id: 'scipy.toeplitz', name: 'Toeplitz Matrix', category: 'solvers', icon: 'T', inputs: [{ name: 'c', type: 'matrix-data', label: 'Column', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'r_json', label: 'Row (JSON)', type: 'text', default: '' }], python_handler: 'scipy_toeplitz', tags: ['scipy', 'numpy'] }

// ── stats ──

const scoreatpercentile: NodeTypeDefinition = { id: 'scipy.scoreatpercentile', name: 'Score at Percentile', category: 'analysis', icon: '%', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'per', label: 'Percentile', type: 'number', default: 50, min: 0, max: 100, step: 0.1 }], python_handler: 'scoreatpercentile_handler', tags: ['scipy', 'numpy'] }

const sem: NodeTypeDefinition = { id: 'scipy.sem', name: 'Standard Error Mean', category: 'analysis', icon: 'σm', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'SEM', required: false }], params: [], python_handler: 'sem_handler', tags: ['scipy', 'numpy'] }

const shapiro: NodeTypeDefinition = { id: 'scipy.shapiro', name: 'Shapiro-Wilk Test', category: 'analysis', icon: 'W', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'shapiro_handler', tags: ['scipy', 'numpy'] }

const shgo: NodeTypeDefinition = { id: 'scipy.shgo', name: 'Simplicial Homology Global Opt', category: 'solvers', icon: 'SHGOμ', inputs: [], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2' }, { name: 'bounds_json', label: 'Bounds (JSON)', type: 'text', default: '[[0, 10]]' }], python_handler: 'shgo', tags: ['scipy'] }

const siegelslopes: NodeTypeDefinition = { id: 'scipy.siegelslopes', name: 'Siegel Slopes', category: 'analysis', icon: 'Σ', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'fit-result', label: 'Slope & Intercept', required: false }], params: [], python_handler: 'siegelslopes_handler', tags: ['scipy', 'numpy'] }

const sigmaclip: NodeTypeDefinition = { id: 'scipy.sigmaclip', name: 'Sigma Clipping', category: 'analysis', icon: 'σ', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Clipped', required: false }], params: [{ name: 'low', label: 'Low Sigma', type: 'number', default: 4, min: 0.1, max: 10, step: 0.1 }, { name: 'high', label: 'High Sigma', type: 'number', default: 4, min: 0.1, max: 10, step: 0.1 }], python_handler: 'sigmaclip_handler', tags: ['scipy', 'numpy'] }

const simpson: NodeTypeDefinition = { id: 'scipy.simpson', name: 'Simpson Integration', category: 'analysis', icon: '∫', inputs: [{ name: 'data', type: 'matrix-data', label: 'Y Values', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Integral', required: false }], params: [{ name: 'dx', label: 'Step Size', type: 'number', default: 1.0, min: 0.001, max: 1000, step: 0.1 }], python_handler: 'simpson', tags: ['scipy', 'numpy'] }

const skew: NodeTypeDefinition = { id: 'scipy.skew', name: 'Skewness', category: 'analysis', icon: 'γ', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Skew', required: false }], params: [{ name: 'bias', label: 'Bias Correction', type: 'select', default: 'true', options: [{ label: 'True', value: 'true' }, { label: 'False', value: 'false' }] }], python_handler: 'skew_handler', tags: ['scipy', 'numpy'] }

const sobolIndices: NodeTypeDefinition = { id: 'scipy.sobol-indices', name: 'Sobol Sensitivity', category: 'analysis', icon: 'S₁', inputs: [], outputs: [{ name: 'result', type: 'stats-result', label: 'Indices', required: false }], params: [{ name: 'func_expression', label: 'Function', type: 'text', default: 'x**2 + 2*y' }, { name: 'n_vars', label: 'Variables', type: 'number', default: 2, min: 1, max: 10, step: 1 }, { name: 'n_samples', label: 'Samples', type: 'number', default: 1024, min: 512, max: 65536, step: 512 }], python_handler: 'sobol_indices_handler', tags: ['scipy'] }

export function registerScipyBatchAu() {
  registerNodeType(scipyRq)
  registerNodeType(scipySignm)
  registerNodeType(scipySinhm)
  registerNodeType(scipySinm)
  registerNodeType(scipySolve)
  registerNodeType(scipySolveTriangular)
  registerNodeType(scipySvd)
  registerNodeType(scipySvdvals)
  registerNodeType(scipyTanhm)
  registerNodeType(scipyTanm)
  registerNodeType(scipyToeplitz)
  registerNodeType(scoreatpercentile)
  registerNodeType(sem)
  registerNodeType(shapiro)
  registerNodeType(shgo)
  registerNodeType(siegelslopes)
  registerNodeType(sigmaclip)
  registerNodeType(simpson)
  registerNodeType(skew)
  registerNodeType(sobolIndices)
}
