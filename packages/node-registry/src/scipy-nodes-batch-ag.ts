import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const scipyGausspulseSigal: NodeTypeDefinition = { id: 'scipy.gausspulse', name: 'Gauss Pulse', category: 'analysis', icon: '〰️', inputs: [], outputs: [{ name: 'result', label: 'Signal', type: 'xy-data' }], params: [{ name: 'fc', label: 'Center Frequency', type: 'number', default: 1000 }, { name: 'bw', label: 'Bandwidth', type: 'number', default: 0.5 }, { name: 'bwr', label: 'Bandwidth Reference', type: 'number', default: -6 }, { name: 't_min', label: 'Time Min', type: 'number', default: -0.01 }, { name: 't_max', label: 'Time Max', type: 'number', default: 0.01 }, { name: 'num_points', label: 'Points', type: 'number', default: 1000 }], python_handler: 'gausspulse_signal', tags: ['scipy', 'signal'] }

const scipyGetWindow: NodeTypeDefinition = { id: 'scipy.get_window', name: 'Get Window', category: 'analysis', icon: '🪟', inputs: [], outputs: [{ name: 'result', label: 'Window', type: 'xy-data' }], params: [{ name: 'window', label: 'Window Type', type: 'select', default: 'hann', options: [{ value: 'hann', label: 'Hann' }, { value: 'hamming', label: 'Hamming' }, { value: 'blackman', label: 'Blackman' }, { value: 'bartlett', label: 'Bartlett' }] }, { name: 'Nx', label: 'Length', type: 'number', default: 256 }, { name: 'fftbins', label: 'FFT Bins', type: 'select', default: 'true', options: [{ value: 'true', label: 'True' }, { value: 'false', label: 'False' }] }], python_handler: 'get_window_signal', tags: ['scipy', 'signal'] }

const scipyGmean: NodeTypeDefinition = { id: 'scipy.gmean', name: 'Geometric Mean', category: 'analysis', icon: '∜', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Value', type: 'number' }], params: [], python_handler: 'gmean_handler', tags: ['scipy'] }

const scipyGoodnessOfFit: NodeTypeDefinition = { id: 'scipy.goodness_of_fit', name: 'Goodness of Fit', category: 'analysis', icon: '📊', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Stats Result', type: 'stats-result' }], params: [{ name: 'dist', label: 'Distribution', type: 'select', default: 'norm', options: [{ value: 'norm', label: 'Normal' }, { value: 'expon', label: 'Exponential' }, { value: 'uniform', label: 'Uniform' }] }, { name: 'n_mc_samples', label: 'MC Samples', type: 'number', default: 9999 }], python_handler: 'goodness_of_fit_handler', tags: ['scipy'] }

const scipyGriddata: NodeTypeDefinition = { id: 'scipy.griddata', name: 'Grid Data', category: 'analysis', icon: '⊞', inputs: [{ name: 'points', label: 'Points', type: 'matrix-data' }, { name: 'values', label: 'Values', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Grid', type: 'matrix-data' }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'linear', options: [{ value: 'linear', label: 'Linear' }, { value: 'nearest', label: 'Nearest' }, { value: 'cubic', label: 'Cubic' }] }, { name: 'grid_size', label: 'Grid Size', type: 'number', default: 50 }], python_handler: 'griddata', tags: ['scipy'] }

const scipyGroupDelay: NodeTypeDefinition = { id: 'scipy.group_delay', name: 'Group Delay', category: 'analysis', icon: '⏳', inputs: [{ name: 'b', label: 'Numerator', type: 'xy-data' }, { name: 'a', label: 'Denominator', type: 'xy-data' }], outputs: [{ name: 'frequencies', label: 'Frequencies', type: 'xy-data' }, { name: 'group_delay', label: 'Group Delay', type: 'xy-data' }], params: [{ name: 'worN', label: 'Frequency Points', type: 'number', default: 512 }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1 }], python_handler: 'group_delay_response', tags: ['scipy', 'signal'] }

const scipyHRoots: NodeTypeDefinition = { id: 'scipy.h_roots', name: 'Hermite Roots', category: 'solvers', icon: '√', inputs: [], outputs: [{ name: 'result', label: 'Roots & Weights', type: 'eigenvalue-result' }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'h_roots', tags: ['scipy', 'numpy'] }

const scipyHeRoots: NodeTypeDefinition = { id: 'scipy.he_roots', name: 'Hermite Probabilist Roots', category: 'solvers', icon: '√', inputs: [], outputs: [{ name: 'result', label: 'Roots & Weights', type: 'eigenvalue-result' }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'he_roots', tags: ['scipy', 'numpy'] }

const scipyHfft: NodeTypeDefinition = { id: 'scipy.hfft', name: 'HFFT', category: 'analysis', icon: '🔀', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'FFT Result', type: 'spectrum-result' }], params: [], python_handler: 'scipy_hfft', tags: ['scipy', 'numpy'] }

const scipyHfft2: NodeTypeDefinition = { id: 'scipy.hfft2', name: 'HFFT 2D', category: 'analysis', icon: '🔀', inputs: [{ name: 'data', label: 'Data', type: 'matrix-data' }], outputs: [{ name: 'result', label: 'FFT Result', type: 'spectrum-result' }], params: [], python_handler: 'scipy_hfft2', tags: ['scipy', 'numpy'] }

const scipyFfftn: NodeTypeDefinition = { id: 'scipy.fftn', name: 'FFT ND', category: 'analysis', icon: '🔀', inputs: [{ name: 'data', label: 'Data', type: 'matrix-data' }], outputs: [{ name: 'result', label: 'FFT Result', type: 'spectrum-result' }], params: [], python_handler: 'scipy_fftn', tags: ['scipy', 'numpy'] }

const scipyHilbert: NodeTypeDefinition = { id: 'scipy.hilbert', name: 'Hilbert Transform', category: 'analysis', icon: '↻', inputs: [{ name: 'data', label: 'Signal', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Analytic Signal', type: 'spectrum-result' }], params: [], python_handler: 'hilbert', tags: ['scipy', 'signal'] }

const scipyHilbert2: NodeTypeDefinition = { id: 'scipy.hilbert2', name: 'Hilbert 2D', category: 'analysis', icon: '↻', inputs: [{ name: 'data', label: 'Data', type: 'matrix-data' }], outputs: [{ name: 'result', label: 'Analytic Signal', type: 'spectrum-result' }], params: [], python_handler: 'hilbert2_signal', tags: ['scipy', 'signal'] }

const scipyHmean: NodeTypeDefinition = { id: 'scipy.hmean', name: 'Harmonic Mean', category: 'analysis', icon: '∜', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Value', type: 'number' }], params: [], python_handler: 'hmean_handler', tags: ['scipy'] }

const scipyIdct: NodeTypeDefinition = { id: 'scipy.idct', name: 'Inverse DCT', category: 'analysis', icon: '🔀', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Result', type: 'xy-data' }], params: [{ name: 'type', label: 'DCT Type', type: 'number', default: 2 }, { name: 'norm', label: 'Normalization', type: 'text', default: '' }], python_handler: 'scipy_idct', tags: ['scipy', 'numpy'] }

const scipyIdctn: NodeTypeDefinition = { id: 'scipy.idctn', name: 'Inverse DCT ND', category: 'analysis', icon: '🔀', inputs: [{ name: 'data', label: 'Data', type: 'matrix-data' }], outputs: [{ name: 'result', label: 'Result', type: 'matrix-data' }], params: [{ name: 'type', label: 'DCT Type', type: 'number', default: 2 }, { name: 'norm', label: 'Normalization', type: 'text', default: '' }], python_handler: 'scipy_idctn', tags: ['scipy', 'numpy'] }

const scipyIdst: NodeTypeDefinition = { id: 'scipy.idst', name: 'Inverse DST', category: 'analysis', icon: '🔀', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Result', type: 'xy-data' }], params: [{ name: 'type', label: 'DST Type', type: 'number', default: 2 }, { name: 'norm', label: 'Normalization', type: 'text', default: '' }], python_handler: 'scipy_idst', tags: ['scipy', 'numpy'] }

const scipyIdstn: NodeTypeDefinition = { id: 'scipy.idstn', name: 'Inverse DST ND', category: 'analysis', icon: '🔀', inputs: [{ name: 'data', label: 'Data', type: 'matrix-data' }], outputs: [{ name: 'result', label: 'Result', type: 'matrix-data' }], params: [{ name: 'type', label: 'DST Type', type: 'number', default: 2 }, { name: 'norm', label: 'Normalization', type: 'text', default: '' }], python_handler: 'scipy_idstn', tags: ['scipy', 'numpy'] }

const scipyIfft: NodeTypeDefinition = { id: 'scipy.ifft', name: 'Inverse FFT', category: 'analysis', icon: '🔀', inputs: [{ name: 'data', label: 'Data', type: 'spectrum-result' }], outputs: [{ name: 'result', label: 'Signal', type: 'xy-data' }], params: [], python_handler: 'scipy_ifft', tags: ['scipy', 'numpy'] }

const scipyIfft2: NodeTypeDefinition = { id: 'scipy.ifft2', name: 'Inverse FFT 2D', category: 'analysis', icon: '🔀', inputs: [{ name: 'data', label: 'Data', type: 'spectrum-result' }], outputs: [{ name: 'result', label: 'Matrix', type: 'matrix-data' }], params: [], python_handler: 'scipy_ifft2', tags: ['scipy', 'numpy'] }

export function registerScipyBatchAg() {
  registerNodeType(scipyGausspulseSigal)
  registerNodeType(scipyGetWindow)
  registerNodeType(scipyGmean)
  registerNodeType(scipyGoodnessOfFit)
  registerNodeType(scipyGriddata)
  registerNodeType(scipyGroupDelay)
  registerNodeType(scipyHRoots)
  registerNodeType(scipyHeRoots)
  registerNodeType(scipyHfft)
  registerNodeType(scipyHfft2)
  registerNodeType(scipyFfftn)
  registerNodeType(scipyHilbert)
  registerNodeType(scipyHilbert2)
  registerNodeType(scipyHmean)
  registerNodeType(scipyIdct)
  registerNodeType(scipyIdctn)
  registerNodeType(scipyIdst)
  registerNodeType(scipyIdstn)
  registerNodeType(scipyIfft)
  registerNodeType(scipyIfft2)
}
