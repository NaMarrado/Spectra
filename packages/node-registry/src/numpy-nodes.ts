import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const eigenvalues: NodeTypeDefinition = {
  id: 'numpy.eigenvalues', name: 'Eigenvalues', category: 'solvers', icon: '\u03BB',
  inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }],
  outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Result', required: false }],
  params: [{ name: 'hermitian', label: 'Hermitian', type: 'select', default: 'false', options: [{ label: 'No (eig)', value: 'false' }, { label: 'Yes (eigh)', value: 'true' }] }],
  python_handler: 'eigenvalues',
  tags: ['numpy', 'quantum'],
}

const svd: NodeTypeDefinition = {
  id: 'numpy.svd', name: 'SVD', category: 'solvers', icon: '\u03A3',
  inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }],
  outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }],
  params: [],
  python_handler: 'svd',
  tags: ['numpy'],
}

const matrixSolve: NodeTypeDefinition = {
  id: 'numpy.matrix-solve', name: 'Solve Ax=b', category: 'solvers', icon: 'x',
  inputs: [
    { name: 'matrix_a', type: 'matrix-data', label: 'A', required: true },
    { name: 'vector_b', type: 'matrix-data', label: 'b', required: true },
  ],
  outputs: [{ name: 'solution', type: 'matrix-data', label: 'x', required: false }],
  params: [],
  python_handler: 'matrix_solve',
  tags: ['numpy'],
}

const matrixInverse: NodeTypeDefinition = {
  id: 'numpy.matrix-inverse', name: 'Matrix Inverse', category: 'solvers', icon: '\u207B\u00B9',
  inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }],
  outputs: [{ name: 'inverse', type: 'matrix-data', label: 'A\u207B\u00B9', required: false }],
  params: [],
  python_handler: 'matrix_inverse',
  tags: ['numpy'],
}

const determinant: NodeTypeDefinition = {
  id: 'numpy.determinant', name: 'Determinant', category: 'analysis', icon: 'det',
  inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }],
  outputs: [{ name: 'value', type: 'number', label: 'det(A)', required: false }],
  params: [],
  python_handler: 'determinant',
  tags: ['numpy'],
}

const norm: NodeTypeDefinition = {
  id: 'numpy.norm', name: 'Norm', category: 'analysis', icon: '\u2016\u2016',
  inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }],
  outputs: [{ name: 'value', type: 'number', label: 'Norm', required: false }],
  params: [{ name: 'ord', label: 'Order', type: 'select', default: 'L2', options: [
    { label: 'L1', value: 'L1' }, { label: 'L2', value: 'L2' },
    { label: 'Frobenius', value: 'Frobenius' }, { label: 'Infinity', value: 'inf' },
  ] }],
  python_handler: 'norm',
  tags: ['numpy'],
}

const fft: NodeTypeDefinition = {
  id: 'numpy.fft', name: 'FFT', category: 'analysis', icon: '\u2131',
  inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }],
  outputs: [{ name: 'result', type: 'fft-result', label: 'FFT', required: false }],
  params: [{ name: 'type', label: 'Type', type: 'select', default: 'fft', options: [
    { label: 'FFT', value: 'fft' }, { label: 'Real FFT', value: 'rfft' }, { label: '2D FFT', value: 'fft2' },
  ] }],
  python_handler: 'fft',
  tags: ['numpy', 'quantum', 'optics'],
}

const ifft: NodeTypeDefinition = {
  id: 'numpy.ifft', name: 'Inverse FFT', category: 'analysis', icon: '\u2131\u207B\u00B9',
  inputs: [{ name: 'data', type: 'fft-result', label: 'FFT Data', required: true }],
  outputs: [{ name: 'result', type: 'matrix-data', label: 'Signal', required: false }],
  params: [{ name: 'type', label: 'Type', type: 'select', default: 'ifft', options: [
    { label: 'IFFT', value: 'ifft' }, { label: 'Real IFFT', value: 'irfft' },
  ] }],
  python_handler: 'ifft',
  tags: ['numpy', 'quantum', 'optics'],
}

const statistics: NodeTypeDefinition = {
  id: 'numpy.statistics', name: 'Statistics', category: 'analysis', icon: '\u03BC',
  inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }],
  outputs: [{ name: 'result', type: 'number', label: 'Stats', required: false }],
  params: [],
  python_handler: 'statistics',
  tags: ['numpy', 'quantum', 'optics', 'chemistry'],
}

const histogram: NodeTypeDefinition = {
  id: 'numpy.histogram', name: 'Histogram', category: 'analysis', icon: '\u2582\u2585\u2587',
  inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }],
  outputs: [{ name: 'result', type: 'histogram-data', label: 'Histogram', required: false }],
  params: [
    { name: 'bins', label: 'Bins', type: 'number', default: 50, min: 2, max: 1000, step: 1 },
  ],
  python_handler: 'histogram',
  tags: ['numpy'],
}

const correlation: NodeTypeDefinition = {
  id: 'numpy.correlation', name: 'Correlation', category: 'analysis', icon: '\u2248',
  inputs: [
    { name: 'signal_a', type: 'matrix-data', label: 'Signal A', required: true },
    { name: 'signal_b', type: 'matrix-data', label: 'Signal B', required: true },
  ],
  outputs: [{ name: 'result', type: 'matrix-data', label: 'Correlation', required: false }],
  params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'full', options: [
    { label: 'Full', value: 'full' }, { label: 'Valid', value: 'valid' }, { label: 'Same', value: 'same' },
  ] }],
  python_handler: 'correlation',
  tags: ['numpy'],
}

const polyfit: NodeTypeDefinition = {
  id: 'numpy.polyfit', name: 'Polynomial Fit', category: 'analysis', icon: '\u222B',
  inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }],
  outputs: [{ name: 'result', type: 'fit-result', label: 'Fit', required: false }],
  params: [{ name: 'degree', label: 'Degree', type: 'number', default: 2, min: 1, max: 20, step: 1 }],
  python_handler: 'polyfit',
  tags: ['numpy'],
}

const randomGenerator: NodeTypeDefinition = {
  id: 'numpy.random-generator', name: 'Random Generator', category: 'sources', icon: '\u2684',
  inputs: [],
  outputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: false }],
  params: [
    { name: 'distribution', label: 'Distribution', type: 'select', default: 'normal', options: [
      { label: 'Normal', value: 'normal' }, { label: 'Uniform', value: 'uniform' },
      { label: 'Poisson', value: 'poisson' }, { label: 'Exponential', value: 'exponential' },
      { label: 'Binomial', value: 'binomial' },
    ] },
    { name: 'size', label: 'Size', type: 'number', default: 1000, min: 1, max: 100000, step: 100 },
    { name: 'param_1', label: 'Param 1 (mean/low)', type: 'number', default: 0, min: -1000, max: 1000, step: 0.1 },
    { name: 'param_2', label: 'Param 2 (std/high)', type: 'number', default: 1, min: 0, max: 1000, step: 0.1 },
    { name: 'seed', label: 'Seed', type: 'number', default: 42, min: 0, max: 999999, step: 1 },
  ],
  python_handler: 'random_generator',
  tags: ['numpy'],
}

const linspace: NodeTypeDefinition = {
  id: 'numpy.linspace', name: 'Linspace', category: 'sources', icon: '\u2026',
  inputs: [],
  outputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: false }],
  params: [
    { name: 'start', label: 'Start', type: 'number', default: 0, min: -10000, max: 10000, step: 0.1 },
    { name: 'stop', label: 'Stop', type: 'number', default: 1, min: -10000, max: 10000, step: 0.1 },
    { name: 'num_points', label: 'Points', type: 'number', default: 100, min: 2, max: 100000, step: 10 },
  ],
  python_handler: 'linspace',
  tags: ['numpy', 'quantum', 'optics', 'chemistry'],
}

const matrixRank: NodeTypeDefinition = { id: 'numpy.matrix-rank', name: 'Matrix Rank', category: 'analysis', icon: 'rk', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'value', type: 'number', label: 'Rank', required: false }], params: [], python_handler: 'matrix_rank', tags: ['numpy'] }
const leastSquares: NodeTypeDefinition = { id: 'numpy.least-squares', name: 'Least Squares', category: 'solvers', icon: 'LS', inputs: [{ name: 'matrix_a', type: 'matrix-data', label: 'A', required: true }, { name: 'vector_b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'solution', type: 'matrix-data', label: 'x', required: false }], params: [], python_handler: 'least_squares', tags: ['numpy'] }
const qrDecomposition: NodeTypeDefinition = { id: 'numpy.qr-decomposition', name: 'QR Decomposition', category: 'solvers', icon: 'QR', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Q,R', required: false }], params: [], python_handler: 'qr_decomposition', tags: ['numpy'] }
const cholesky: NodeTypeDefinition = { id: 'numpy.cholesky', name: 'Cholesky', category: 'solvers', icon: 'LL\u1D40', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'L', required: false }], params: [], python_handler: 'cholesky', tags: ['numpy'] }
const pseudoInverse: NodeTypeDefinition = { id: 'numpy.pseudo-inverse', name: 'Pseudo-Inverse', category: 'solvers', icon: 'A\u207A', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'inverse', type: 'matrix-data', label: 'A\u207A', required: false }], params: [], python_handler: 'pseudo_inverse', tags: ['numpy'] }
const fftShift: NodeTypeDefinition = { id: 'numpy.fft-shift', name: 'FFT Shift', category: 'analysis', icon: '\u21C6', inputs: [{ name: 'data', type: 'fft-result', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Shifted', required: false }], params: [{ name: 'direction', label: 'Direction', type: 'select', default: 'forward', options: [{ label: 'Forward', value: 'forward' }, { label: 'Inverse', value: 'inverse' }] }], python_handler: 'fft_shift', tags: ['numpy', 'quantum', 'optics'] }
const convolveDef: NodeTypeDefinition = { id: 'numpy.convolve', name: 'Convolve', category: 'analysis', icon: '*', inputs: [{ name: 'signal_a', type: 'matrix-data', label: 'Signal A', required: true }, { name: 'signal_b', type: 'matrix-data', label: 'Signal B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'full', options: [{ label: 'Full', value: 'full' }, { label: 'Valid', value: 'valid' }, { label: 'Same', value: 'same' }] }], python_handler: 'convolve', tags: ['numpy'] }
const covarianceDef: NodeTypeDefinition = { id: 'numpy.covariance', name: 'Covariance', category: 'analysis', icon: 'cov', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'corrcoef', options: [{ label: 'Correlation', value: 'corrcoef' }, { label: 'Covariance', value: 'cov' }] }], python_handler: 'covariance', tags: ['numpy'] }

export function registerNumpyNodes() {
  registerNodeType(eigenvalues)
  registerNodeType(svd)
  registerNodeType(matrixSolve)
  registerNodeType(matrixInverse)
  registerNodeType(determinant)
  registerNodeType(norm)
  registerNodeType(fft)
  registerNodeType(ifft)
  registerNodeType(statistics)
  registerNodeType(histogram)
  registerNodeType(correlation)
  registerNodeType(polyfit)
  registerNodeType(randomGenerator)
  registerNodeType(linspace)
  registerNodeType(matrixRank)
  registerNodeType(leastSquares)
  registerNodeType(qrDecomposition)
  registerNodeType(cholesky)
  registerNodeType(pseudoInverse)
  registerNodeType(fftShift)
  registerNodeType(convolveDef)
  registerNodeType(covarianceDef)
}
