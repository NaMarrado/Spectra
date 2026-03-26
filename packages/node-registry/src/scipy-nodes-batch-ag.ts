import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const gausspulseSignal: NodeTypeDefinition = { id: 'scipy.gausspulse-signal', name: 'Gauss Pulse', category: 'signal-processing', icon: '~', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Signal', required: false }], params: [{ name: 'fc', label: 'Center Frequency', type: 'number', default: 1000 }, { name: 'bw', label: 'Bandwidth', type: 'number', default: 0.5 }, { name: 'bwr', label: 'Bandwidth Reference', type: 'number', default: -6 }, { name: 't_min', label: 'Time Min', type: 'number', default: -0.01 }, { name: 't_max', label: 'Time Max', type: 'number', default: 0.01 }, { name: 'num_points', label: 'Points', type: 'number', default: 1000 }], python_handler: 'gausspulse_signal', tags: ['scipy', 'numpy'] }

const getWindowSignal: NodeTypeDefinition = { id: 'scipy.get-window', name: 'Get Window', category: 'signal-processing', icon: 'W', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Window', required: false }], params: [{ name: 'window', label: 'Window Type', type: 'select', default: 'hann', options: [{ value: 'hann', label: 'Hann' }, { value: 'hamming', label: 'Hamming' }, { value: 'blackman', label: 'Blackman' }, { value: 'bartlett', label: 'Bartlett' }] }, { name: 'Nx', label: 'Length', type: 'number', default: 256 }, { name: 'fftbins', label: 'FFT Bins', type: 'select', default: 'true', options: [{ value: 'true', label: 'True' }, { value: 'false', label: 'False' }] }], python_handler: 'get_window_signal', tags: ['scipy', 'numpy'] }

const gmean: NodeTypeDefinition = { id: 'scipy.gmean', name: 'Geometric Mean', category: 'statistics', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [], python_handler: 'gmean', tags: ['scipy'] }

const goodnessOfFit: NodeTypeDefinition = { id: 'scipy.goodness-of-fit', name: 'Goodness of Fit', category: 'statistics', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'dist', label: 'Distribution', type: 'select', default: 'norm', options: [{ value: 'norm', label: 'Normal' }, { value: 'expon', label: 'Exponential' }, { value: 'uniform', label: 'Uniform' }] }, { name: 'n_mc_samples', label: 'MC Samples', type: 'number', default: 9999 }], python_handler: 'goodness_of_fit', tags: ['scipy'] }

const griddataInterp: NodeTypeDefinition = { id: 'scipy.griddata', name: 'Grid Interpolation', category: 'interpolation', icon: '#', inputs: [{ name: 'points', type: 'matrix-data', label: 'Points', required: true }, { name: 'values', type: 'matrix-data', label: 'Values', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Grid', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'linear', options: [{ value: 'linear', label: 'Linear' }, { value: 'nearest', label: 'Nearest' }, { value: 'cubic', label: 'Cubic' }] }, { name: 'grid_size', label: 'Grid Size', type: 'number', default: 50 }], python_handler: 'griddata', tags: ['scipy'] }

const groupDelayResponse: NodeTypeDefinition = { id: 'scipy.group-delay', name: 'Group Delay', category: 'signal-processing', icon: 'D', inputs: [{ name: 'b', type: 'matrix-data', label: 'Numerator', required: true }, { name: 'a', type: 'matrix-data', label: 'Denominator', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'worN', label: 'Frequency Points', type: 'number', default: 512 }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1 }], python_handler: 'group_delay_response', tags: ['scipy', 'numpy'] }

const hRoots: NodeTypeDefinition = { id: 'scipy.h-roots', name: 'Hermite Roots', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'h_roots', tags: ['scipy', 'numpy'] }

const heRoots: NodeTypeDefinition = { id: 'scipy.he-roots', name: 'Hermite Probabilist Roots', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'he_roots', tags: ['scipy', 'numpy'] }

const hfft: NodeTypeDefinition = { id: 'scipy.hfft', name: 'Hermitian FFT', category: 'transforms', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_hfft', tags: ['scipy', 'numpy'] }

const hfft2: NodeTypeDefinition = { id: 'scipy.hfft2', name: 'Hermitian FFT 2D', category: 'transforms', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_hfft2', tags: ['scipy', 'numpy'] }

const hfftn: NodeTypeDefinition = { id: 'scipy.hfftn', name: 'Hermitian FFT N-D', category: 'transforms', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_hfftn', tags: ['scipy', 'numpy'] }

const hilbertTransform: NodeTypeDefinition = { id: 'scipy.hilbert', name: 'Hilbert Transform', category: 'signal-processing', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Analytic', required: false }], params: [], python_handler: 'hilbert', tags: ['scipy', 'numpy'] }

const hilbert2Signal: NodeTypeDefinition = { id: 'scipy.hilbert2', name: 'Hilbert 2D', category: 'signal-processing', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'hilbert2_signal', tags: ['scipy', 'numpy'] }

const hmean: NodeTypeDefinition = { id: 'scipy.hmean', name: 'Harmonic Mean', category: 'statistics', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [], python_handler: 'hmean', tags: ['scipy'] }

const idct: NodeTypeDefinition = { id: 'scipy.idct', name: 'Inverse DCT', category: 'transforms', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'type', label: 'DCT Type', type: 'number', default: 2 }, { name: 'norm', label: 'Norm', type: 'text', default: '' }], python_handler: 'scipy_idct', tags: ['scipy', 'numpy'] }

const idctn: NodeTypeDefinition = { id: 'scipy.idctn', name: 'Inverse DCT N-D', category: 'transforms', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'type', label: 'DCT Type', type: 'number', default: 2 }, { name: 'norm', label: 'Norm', type: 'text', default: '' }], python_handler: 'scipy_idctn', tags: ['scipy', 'numpy'] }

const idst: NodeTypeDefinition = { id: 'scipy.idst', name: 'Inverse DST', category: 'transforms', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'type', label: 'DST Type', type: 'number', default: 2 }, { name: 'norm', label: 'Norm', type: 'text', default: '' }], python_handler: 'scipy_idst', tags: ['scipy', 'numpy'] }

const idstn: NodeTypeDefinition = { id: 'scipy.idstn', name: 'Inverse DST N-D', category: 'transforms', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'type', label: 'DST Type', type: 'number', default: 2 }, { name: 'norm', label: 'Norm', type: 'text', default: '' }], python_handler: 'scipy_idstn', tags: ['scipy', 'numpy'] }

const ifft: NodeTypeDefinition = { id: 'scipy.ifft', name: 'Inverse FFT', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Signal', required: false }], params: [], python_handler: 'scipy_ifft', tags: ['scipy', 'numpy'] }

const ifft2: NodeTypeDefinition = { id: 'scipy.ifft2', name: 'Inverse FFT 2D', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_ifft2', tags: ['scipy', 'numpy'] }

export function registerScipyBatchAg() {
  registerNodeType(gausspulseSignal)
  registerNodeType(getWindowSignal)
  registerNodeType(gmean)
  registerNodeType(goodnessOfFit)
  registerNodeType(griddataInterp)
  registerNodeType(groupDelayResponse)
  registerNodeType(hRoots)
  registerNodeType(heRoots)
  registerNodeType(hfft)
  registerNodeType(hfft2)
  registerNodeType(hfftn)
  registerNodeType(hilbertTransform)
  registerNodeType(hilbert2Signal)
  registerNodeType(hmean)
  registerNodeType(idct)
  registerNodeType(idctn)
  registerNodeType(idst)
  registerNodeType(idstn)
  registerNodeType(ifft)
  registerNodeType(ifft2)
}
