import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const solveBanded: NodeTypeDefinition = { id: 'scipy.solve-banded', name: 'Solve Banded', category: 'linear-algebra', icon: 'B', inputs: [{ name: 'ab', type: 'matrix-data', label: 'Banded Matrix', required: true }, { name: 'b', type: 'matrix-data', label: 'RHS', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'l', label: 'Lower', type: 'number', default: 0 }, { name: 'u', label: 'Upper', type: 'number', default: 0 }], python_handler: 'solve_banded', tags: ['mathematics'] }

const solveBvp: NodeTypeDefinition = { id: 'scipy.solve-bvp', name: 'Boundary Value Problem', category: 'integration', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'rhs_expression', label: 'RHS', type: 'text', default: 'y' }, { name: 'bc_expression', label: 'BC', type: 'text', default: 'ya[0], yb[0]-1' }, { name: 'x_start', label: 'x Start', type: 'number', default: 0 }, { name: 'x_end', label: 'x End', type: 'number', default: 1 }, { name: 'num_points', label: 'Points', type: 'number', default: 50 }], python_handler: 'solve_bvp', tags: ['mathematics'] }

const solveCirculant: NodeTypeDefinition = { id: 'scipy.solve-circulant', name: 'Solve Circulant', category: 'linear-algebra', icon: 'C', inputs: [{ name: 'c', type: 'matrix-data', label: 'First Row', required: true }, { name: 'b', type: 'matrix-data', label: 'RHS', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'solve_circulant', tags: ['mathematics'] }

const solveContinuousAre: NodeTypeDefinition = { id: 'scipy.solve-continuous-are', name: 'Continuous Riccati', category: 'linear-algebra', icon: 'R', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }, { name: 'Q', type: 'matrix-data', label: 'Q', required: true }, { name: 'R', type: 'matrix-data', label: 'R', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'solve_continuous_are', tags: ['mathematics'] }

const solveContinuousLyapunov: NodeTypeDefinition = { id: 'scipy.solve-continuous-lyapunov', name: 'Continuous Lyapunov', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'Q', type: 'matrix-data', label: 'Q', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'solve_continuous_lyapunov', tags: ['mathematics'] }

const solveDiscreteAre: NodeTypeDefinition = { id: 'scipy.solve-discrete-are', name: 'Discrete Riccati', category: 'linear-algebra', icon: 'R', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }, { name: 'Q', type: 'matrix-data', label: 'Q', required: true }, { name: 'R', type: 'matrix-data', label: 'R', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'solve_discrete_are', tags: ['mathematics'] }

const solveDiscreteLyapunov: NodeTypeDefinition = { id: 'scipy.solve-discrete-lyapunov', name: 'Discrete Lyapunov', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'Q', type: 'matrix-data', label: 'Q', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'solve_discrete_lyapunov', tags: ['mathematics'] }

const solveIvp: NodeTypeDefinition = { id: 'scipy.solve-ivp', name: 'ODE Solver (IVP)', category: 'integration', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'expression', label: 'dy/dt', type: 'text', default: '-0.5*y' }, { name: 'y0_json', label: 'y0', type: 'text', default: '[1]' }, { name: 't_start', label: 't Start', type: 'number', default: 0 }, { name: 't_end', label: 't End', type: 'number', default: 10 }, { name: 'num_points', label: 'Points', type: 'number', default: 200 }, { name: 'method', label: 'Method', type: 'select', default: 'RK45', options: [{ label: 'RK45', value: 'RK45' }, { label: 'RK23', value: 'RK23' }, { label: 'DOP853', value: 'DOP853' }, { label: 'Radau', value: 'Radau' }, { label: 'BDF', value: 'BDF' }, { label: 'LSODA', value: 'LSODA' }] }], python_handler: 'solve_ivp', tags: ['mathematics', 'quantum', 'chemistry'] }

const solveSylvester: NodeTypeDefinition = { id: 'scipy.solve-sylvester', name: 'Sylvester Equation', category: 'linear-algebra', icon: 'S', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }, { name: 'Q', type: 'matrix-data', label: 'Q', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'solve_sylvester', tags: ['mathematics'] }

const solveToeplitz: NodeTypeDefinition = { id: 'scipy.solve-toeplitz', name: 'Solve Toeplitz', category: 'linear-algebra', icon: 'T', inputs: [{ name: 'c_or_cr', type: 'matrix-data', label: 'Toeplitz', required: true }, { name: 'b', type: 'matrix-data', label: 'RHS', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'solve_toeplitz', tags: ['mathematics'] }

const solvehBanded: NodeTypeDefinition = { id: 'scipy.solveh-banded', name: 'Solve Hermitian Banded', category: 'linear-algebra', icon: 'H', inputs: [{ name: 'ab', type: 'matrix-data', label: 'Banded Matrix', required: true }, { name: 'b', type: 'matrix-data', label: 'RHS', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'lower', label: 'Lower', type: 'select', default: 'false', options: [{ label: 'No', value: 'false' }, { label: 'Yes', value: 'true' }] }], python_handler: 'solveh_banded', tags: ['mathematics'] }

const somersd: NodeTypeDefinition = { id: 'scipy.somersd', name: "Somers' D", category: 'statistics', icon: 'D', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'somersd', tags: ['mathematics'] }

const sosfiltApply: NodeTypeDefinition = { id: 'scipy.sosfilt-apply', name: 'SOS Filter', category: 'signal-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }, { name: 'sos', type: 'matrix-data', label: 'SOS', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [], python_handler: 'sosfilt_apply', tags: ['mathematics'] }

const sosfiltfiltApply: NodeTypeDefinition = { id: 'scipy.sosfiltfilt-apply', name: 'SOS Zero-Phase Filter', category: 'signal-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }, { name: 'sos', type: 'matrix-data', label: 'SOS', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [], python_handler: 'sosfiltfilt_apply', tags: ['mathematics'] }

const sparseBicg: NodeTypeDefinition = { id: 'scipy.sparse-bicg', name: 'Sparse BiCG', category: 'linear-algebra', icon: 'B', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iter', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 0.00001 }], python_handler: 'sparse_bicg', tags: ['mathematics'] }

const sparseBicgstab: NodeTypeDefinition = { id: 'scipy.sparse-bicgstab', name: 'Sparse BiCGSTAB', category: 'linear-algebra', icon: 'B', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iter', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 0.00001 }], python_handler: 'sparse_bicgstab', tags: ['mathematics'] }

const sparseBlockArray: NodeTypeDefinition = { id: 'scipy.sparse-block-array', name: 'Sparse Block Array', category: 'linear-algebra', icon: 'B', inputs: [{ name: 'blocks', type: 'matrix-data', label: 'Blocks', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_block_array', tags: ['mathematics'] }

const sparseBlockDiag: NodeTypeDefinition = { id: 'scipy.sparse-block-diag', name: 'Sparse Block Diagonal', category: 'linear-algebra', icon: 'B', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_block_diag', tags: ['mathematics'] }

const sparseBmat: NodeTypeDefinition = { id: 'scipy.sparse-bmat', name: 'Sparse Block Matrix', category: 'linear-algebra', icon: 'B', inputs: [{ name: 'blocks', type: 'matrix-data', label: 'Blocks', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR', value: 'csr' }, { label: 'CSC', value: 'csc' }] }], python_handler: 'sparse_bmat', tags: ['mathematics'] }

const sparseCg: NodeTypeDefinition = { id: 'scipy.sparse-cg', name: 'Sparse CG Solver', category: 'linear-algebra', icon: 'C', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'maxiter', label: 'Max Iter', type: 'number', default: 1000 }, { name: 'tol', label: 'Tolerance', type: 'number', default: 0.00001 }], python_handler: 'sparse_cg', tags: ['mathematics'] }

export function registerScipyBatchAv() {
  registerNodeType(solveBanded)
  registerNodeType(solveBvp)
  registerNodeType(solveCirculant)
  registerNodeType(solveContinuousAre)
  registerNodeType(solveContinuousLyapunov)
  registerNodeType(solveDiscreteAre)
  registerNodeType(solveDiscreteLyapunov)
  registerNodeType(solveIvp)
  registerNodeType(solveSylvester)
  registerNodeType(solveToeplitz)
  registerNodeType(solvehBanded)
  registerNodeType(somersd)
  registerNodeType(sosfiltApply)
  registerNodeType(sosfiltfiltApply)
  registerNodeType(sparseBicg)
  registerNodeType(sparseBicgstab)
  registerNodeType(sparseBlockArray)
  registerNodeType(sparseBlockDiag)
  registerNodeType(sparseBmat)
  registerNodeType(sparseCg)
}
