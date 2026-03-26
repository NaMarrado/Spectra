import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const dctn: NodeTypeDefinition = { id: 'scipy.dctn', name: 'Discrete Cosine Transform N-D', category: 'transforms', icon: '∿', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Transformed', required: false }], params: [{ name: 'type', label: 'Type', type: 'select', default: 2 }, { name: 'norm', label: 'Norm', type: 'select', default: null }], python_handler: 'scipy_dctn', tags: ['scipy', 'numpy'] }

const decimateSignal: NodeTypeDefinition = { id: 'scipy.decimate-signal', name: 'Decimate Signal', category: 'signal-processing', icon: '↓', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Decimated', required: false }], params: [{ name: 'q', label: 'Factor', type: 'number', default: 2 }, { name: 'ftype', label: 'Filter Type', type: 'select', default: 'iir' }, { name: 'zero_phase', label: 'Zero Phase', type: 'select', default: true }], python_handler: 'decimate_signal', tags: ['scipy', 'numpy'] }

const deconvolveSignal: NodeTypeDefinition = { id: 'scipy.deconvolve-signal', name: 'Deconvolve Signal', category: 'signal-processing', icon: '÷', inputs: [{ name: 'signal', type: 'matrix-data', label: 'Signal', required: true }, { name: 'divisor', type: 'matrix-data', label: 'Divisor', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'deconvolve_signal', tags: ['scipy', 'numpy'] }

const describe: NodeTypeDefinition = { id: 'scipy.describe', name: 'Describe Statistics', category: 'statistics', icon: '📊', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Statistics', required: false }], params: [], python_handler: 'describe', tags: ['scipy'] }

const detrendSignal: NodeTypeDefinition = { id: 'scipy.detrend-signal', name: 'Detrend Signal', category: 'signal-processing', icon: 'ℓ', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Detrended', required: false }], params: [{ name: 'type', label: 'Type', type: 'select', default: 'linear' }], python_handler: 'detrend_signal', tags: ['scipy', 'numpy'] }

const differentialEntropy: NodeTypeDefinition = { id: 'scipy.differential-entropy', name: 'Differential Entropy', category: 'statistics', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Entropy', required: false }], params: [], python_handler: 'differential_entropy_handler', tags: ['scipy'] }

const differentialEvolution: NodeTypeDefinition = { id: 'scipy.differential-evolution', name: 'Differential Evolution', category: 'optimization', icon: '∞', inputs: [], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Optimization', required: false }], params: [{ name: 'expression', label: 'Expression', type: 'text', default: 'x**2' }, { name: 'bounds_json', label: 'Bounds (JSON)', type: 'text', default: '[[0, 10]]' }, { name: 'strategy', label: 'Strategy', type: 'select', default: 'best1bin' }, { name: 'maxiter', label: 'Max Iterations', type: 'number', default: 1000 }, { name: 'seed', label: 'Seed', type: 'number', default: null }], python_handler: 'differential_evolution', tags: ['scipy'] }

const direct: NodeTypeDefinition = { id: 'scipy.direct', name: 'DIRECT Algorithm', category: 'optimization', icon: '⚡', inputs: [], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Optimization', required: false }], params: [{ name: 'expression', label: 'Expression', type: 'text', default: 'x**2' }, { name: 'bounds_json', label: 'Bounds (JSON)', type: 'text', default: '[[0, 10]]' }, { name: 'maxiter', label: 'Max Iterations', type: 'number', default: 1000 }], python_handler: 'direct', tags: ['scipy'] }

const directionalStats: NodeTypeDefinition = { id: 'scipy.directional-stats', name: 'Directional Statistics', category: 'statistics', icon: '→', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Statistics', required: false }], params: [], python_handler: 'directional_stats_handler', tags: ['scipy'] }

const dirichlet: NodeTypeDefinition = { id: 'scipy.dirichlet', name: 'Dirichlet Distribution', category: 'statistics', icon: 'D', inputs: [{ name: 'x', type: 'matrix-data', label: 'X Data', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample' }, { name: 'alpha_json', label: 'Alpha (JSON)', type: 'text', default: '[1, 1, 1]' }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'dirichlet_handler', tags: ['scipy'] }

const dirichletMultinomial: NodeTypeDefinition = { id: 'scipy.dirichlet-multinomial', name: 'Dirichlet Multinomial Distribution', category: 'statistics', icon: 'M', inputs: [{ name: 'x', type: 'matrix-data', label: 'X Data', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample' }, { name: 'alpha_json', label: 'Alpha (JSON)', type: 'text', default: '[1, 1, 1]' }, { name: 'n', label: 'N', type: 'number', default: 10 }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'dirichlet_multinomial_handler', tags: ['scipy'] }

const distribution: NodeTypeDefinition = { id: 'scipy.distribution', name: 'Statistical Distribution', category: 'statistics', icon: '⊗', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Distribution', required: false }], params: [{ name: 'distribution', label: 'Distribution', type: 'select', default: 'normal' }, { name: 'operation', label: 'Operation', type: 'select', default: 'sample' }, { name: 'param1', label: 'Parameter 1', type: 'number', default: 0 }, { name: 'param2', label: 'Parameter 2', type: 'number', default: 1 }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'distribution', tags: ['scipy'] }

const dpraetoLognorm: NodeTypeDefinition = { id: 'scipy.dpareto-lognorm', name: 'Double Pareto Lognormal', category: 'statistics', icon: 'δ', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Distribution', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample' }, { name: 'alpha', label: 'Alpha', type: 'number', default: 1 }, { name: 'beta', label: 'Beta', type: 'number', default: 1 }, { name: 'size', label: 'Size', type: 'number', default: 1000 }, { name: 'num_points', label: 'Points', type: 'number', default: 200 }], python_handler: 'dpareto_lognorm_handler', tags: ['scipy'] }

const dst: NodeTypeDefinition = { id: 'scipy.dst', name: 'Discrete Sine Transform', category: 'transforms', icon: '∿', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Transformed', required: false }], params: [{ name: 'type', label: 'Type', type: 'select', default: 2 }, { name: 'norm', label: 'Norm', type: 'select', default: null }], python_handler: 'scipy_dst', tags: ['scipy', 'numpy'] }

const dstn: NodeTypeDefinition = { id: 'scipy.dstn', name: 'Discrete Sine Transform N-D', category: 'transforms', icon: '∿', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Transformed', required: false }], params: [{ name: 'type', label: 'Type', type: 'select', default: 2 }, { name: 'norm', label: 'Norm', type: 'select', default: null }], python_handler: 'scipy_dstn', tags: ['scipy', 'numpy'] }

const dualAnnealing: NodeTypeDefinition = { id: 'scipy.dual-annealing', name: 'Dual Annealing', category: 'optimization', icon: 'A', inputs: [], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Optimization', required: false }], params: [{ name: 'expression', label: 'Expression', type: 'text', default: 'x**2' }, { name: 'bounds_json', label: 'Bounds (JSON)', type: 'text', default: '[[0, 10]]' }, { name: 'maxiter', label: 'Max Iterations', type: 'number', default: 1000 }, { name: 'seed', label: 'Seed', type: 'number', default: null }], python_handler: 'dual_annealing', tags: ['scipy'] }

const dunnett: NodeTypeDefinition = { id: 'scipy.dunnett', name: 'Dunnett Test', category: 'statistics', icon: '†', inputs: [{ name: 'sample1', type: 'matrix-data', label: 'Sample', required: true }, { name: 'control', type: 'matrix-data', label: 'Control', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided' }], python_handler: 'dunnett_handler', tags: ['scipy'] }

const ecdf: NodeTypeDefinition = { id: 'scipy.ecdf', name: 'Empirical CDF', category: 'statistics', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'CDF', required: false }], params: [], python_handler: 'ecdf_handler', tags: ['scipy'] }

const eigBanded: NodeTypeDefinition = { id: 'scipy.eig-banded', name: 'Eigenvalue Decomposition Banded', category: 'linear-algebra', icon: 'λ', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues', required: false }], params: [{ name: 'lower', label: 'Lower', type: 'select', default: false }], python_handler: 'eig_banded', tags: ['scipy', 'numpy'] }

const eighTridiagonal: NodeTypeDefinition = { id: 'scipy.eigh-tridiagonal', name: 'Eigenvalue Decomposition Tridiagonal', category: 'linear-algebra', icon: 'λ', inputs: [{ name: 'diagonal', type: 'matrix-data', label: 'Diagonal', required: true }, { name: 'off_diagonal', type: 'matrix-data', label: 'Off-Diagonal', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues', required: false }], params: [], python_handler: 'eigh_tridiagonal', tags: ['scipy', 'numpy'] }

export function registerScipyBatchAd() {
  registerNodeType(dctn)
  registerNodeType(decimateSignal)
  registerNodeType(deconvolveSignal)
  registerNodeType(describe)
  registerNodeType(detrendSignal)
  registerNodeType(differentialEntropy)
  registerNodeType(differentialEvolution)
  registerNodeType(direct)
  registerNodeType(directionalStats)
  registerNodeType(dirichlet)
  registerNodeType(dirichletMultinomial)
  registerNodeType(distribution)
  registerNodeType(dpraetoLognorm)
  registerNodeType(dst)
  registerNodeType(dstn)
  registerNodeType(dualAnnealing)
  registerNodeType(dunnett)
  registerNodeType(ecdf)
  registerNodeType(eigBanded)
  registerNodeType(eighTridiagonal)
}
