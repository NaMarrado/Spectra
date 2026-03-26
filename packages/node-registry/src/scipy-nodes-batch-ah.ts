import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const ifftn: NodeTypeDefinition = { id: 'scipy.ifftn', name: 'Inverse FFT N-D', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_ifftn', tags: ['scipy', 'numpy'] }

const ifftshift: NodeTypeDefinition = { id: 'scipy.ifftshift', name: 'Inverse FFT Shift', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_ifftshift', tags: ['scipy', 'numpy'] }

const ifht: NodeTypeDefinition = { id: 'scipy.ifht', name: 'Inverse Fast Hankel', category: 'transforms', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'dln', label: 'dln', type: 'number', default: 0.0 }, { name: 'mu', label: 'mu', type: 'number', default: 0.0 }, { name: 'offset', label: 'Offset', type: 'number', default: 0.0 }], python_handler: 'scipy_ifht', tags: ['scipy', 'numpy'] }

const ihfft: NodeTypeDefinition = { id: 'scipy.ihfft', name: 'Inverse Hermitian FFT', category: 'transforms', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_ihfft', tags: ['scipy', 'numpy'] }

const ihfft2: NodeTypeDefinition = { id: 'scipy.ihfft2', name: 'Inverse Hermitian FFT 2D', category: 'transforms', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_ihfft2', tags: ['scipy', 'numpy'] }

const ihfftn: NodeTypeDefinition = { id: 'scipy.ihfftn', name: 'Inverse Hermitian FFT N-D', category: 'transforms', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_ihfftn', tags: ['scipy', 'numpy'] }

const iircombFilter: NodeTypeDefinition = { id: 'scipy.iircomb-filter', name: 'IIR Comb Filter', category: 'signal-processing', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'w0', label: 'Frequency', type: 'number', default: 0.1 }, { name: 'Q', label: 'Quality', type: 'number', default: 30 }, { name: 'ftype', label: 'Type', type: 'select', default: 'notch', options: [{ label: 'Notch', value: 'notch' }, { label: 'Peak', value: 'peak' }] }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }], python_handler: 'iircomb_filter', tags: ['scipy', 'numpy'] }

const iirdesignFilter: NodeTypeDefinition = { id: 'scipy.iirdesign-filter', name: 'IIR Design Filter', category: 'signal-processing', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'wp', label: 'Passband', type: 'number', default: 0.1 }, { name: 'ws', label: 'Stopband', type: 'number', default: 0.15 }, { name: 'gpass', label: 'Max Loss (dB)', type: 'number', default: 3 }, { name: 'gstop', label: 'Min Atten (dB)', type: 'number', default: 40 }, { name: 'ftype', label: 'Type', type: 'select', default: 'butter', options: [{ label: 'Butterworth', value: 'butter' }, { label: 'Chebyshev I', value: 'cheby1' }, { label: 'Chebyshev II', value: 'cheby2' }, { label: 'Elliptic', value: 'ellip' }] }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }], python_handler: 'iirdesign_filter', tags: ['scipy', 'numpy'] }

const iirfilterDesign: NodeTypeDefinition = { id: 'scipy.iirfilter-design', name: 'IIR Filter Design', category: 'signal-processing', icon: 'I', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 4 }, { name: 'Wn', label: 'Cutoff', type: 'number', default: 0.1 }, { name: 'btype', label: 'Band', type: 'select', default: 'low', options: [{ label: 'Lowpass', value: 'low' }, { label: 'Highpass', value: 'high' }, { label: 'Bandpass', value: 'band' }, { label: 'Bandstop', value: 'stop' }] }, { name: 'ftype', label: 'Type', type: 'select', default: 'butter', options: [{ label: 'Butterworth', value: 'butter' }, { label: 'Chebyshev I', value: 'cheby1' }, { label: 'Chebyshev II', value: 'cheby2' }, { label: 'Elliptic', value: 'ellip' }] }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }], python_handler: 'iirfilter_design', tags: ['scipy', 'numpy'] }

const iirnotchFilter: NodeTypeDefinition = { id: 'scipy.iirnotch-filter', name: 'IIR Notch Filter', category: 'signal-processing', icon: 'N', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'w0', label: 'Frequency', type: 'number', default: 0.1 }, { name: 'Q', label: 'Quality', type: 'number', default: 30 }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }], python_handler: 'iirnotch_filter', tags: ['scipy', 'numpy'] }

const iirpeakFilter: NodeTypeDefinition = { id: 'scipy.iirpeak-filter', name: 'IIR Peak Filter', category: 'signal-processing', icon: 'P', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'w0', label: 'Frequency', type: 'number', default: 0.1 }, { name: 'Q', label: 'Quality', type: 'number', default: 30 }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }], python_handler: 'iirpeak_filter', tags: ['scipy', 'numpy'] }

const impulseResponse: NodeTypeDefinition = { id: 'scipy.impulse-response', name: 'Impulse Response', category: 'signal-processing', icon: 'I', inputs: [{ name: 'system_num', type: 'matrix-data', label: 'Numerator', required: true }, { name: 'system_den', type: 'matrix-data', label: 'Denominator', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Response', required: false }], params: [{ name: 't_end', label: 'End Time', type: 'number', default: 1 }, { name: 'num_points', label: 'Points', type: 'number', default: 200 }], python_handler: 'impulse_response', tags: ['scipy', 'numpy'] }

const interp1dNode: NodeTypeDefinition = { id: 'scipy.interp1d', name: 'Interpolate 1D', category: 'interpolation', icon: 'i', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Interpolated', required: false }], params: [{ name: 'kind', label: 'Method', type: 'select', default: 'linear', options: [{ label: 'Linear', value: 'linear' }, { label: 'Nearest', value: 'nearest' }, { label: 'Quadratic', value: 'quadratic' }, { label: 'Cubic', value: 'cubic' }] }, { name: 'num_points', label: 'Points', type: 'number', default: 100 }], python_handler: 'interp1d', tags: ['scipy'] }

const interpnNode: NodeTypeDefinition = { id: 'scipy.interpn', name: 'Interpolate N-D', category: 'interpolation', icon: 'i', inputs: [{ name: 'points', type: 'matrix-data', label: 'Points', required: true }, { name: 'values', type: 'matrix-data', label: 'Values', required: true }, { name: 'xi', type: 'matrix-data', label: 'Query', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'linear', options: [{ label: 'Linear', value: 'linear' }, { label: 'Nearest', value: 'nearest' }] }], python_handler: 'interpn', tags: ['scipy'] }

const invwishartDist: NodeTypeDefinition = { id: 'scipy.invwishart', name: 'Inverse Wishart', category: 'statistics', icon: 'W', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'Log-PDF', value: 'logpdf' }] }, { name: 'df', label: 'Degrees of Freedom', type: 'number', default: 5 }, { name: 'scale_json', label: 'Scale Matrix', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'size', label: 'Size', type: 'number', default: 100 }], python_handler: 'invwishart', tags: ['scipy'] }

const iqrStat: NodeTypeDefinition = { id: 'scipy.iqr', name: 'Interquartile Range', category: 'statistics', icon: 'Q', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'IQR', required: false }], params: [], python_handler: 'iqr', tags: ['scipy'] }

const irfft: NodeTypeDefinition = { id: 'scipy.irfft', name: 'Inverse Real FFT', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_irfft', tags: ['scipy', 'numpy'] }

const irfft2: NodeTypeDefinition = { id: 'scipy.irfft2', name: 'Inverse Real FFT 2D', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_irfft2', tags: ['scipy', 'numpy'] }

const irfftn: NodeTypeDefinition = { id: 'scipy.irfftn', name: 'Inverse Real FFT N-D', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_irfftn', tags: ['scipy', 'numpy'] }

const isotonicRegression: NodeTypeDefinition = { id: 'scipy.isotonic-regression', name: 'Isotonic Regression', category: 'optimization', icon: 'R', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'increasing', label: 'Increasing', type: 'select', default: 'true', options: [{ label: 'Yes', value: 'true' }, { label: 'No', value: 'false' }] }], python_handler: 'isotonic_regression', tags: ['scipy'] }

export function registerScipyBatchAh() {
  registerNodeType(ifftn)
  registerNodeType(ifftshift)
  registerNodeType(ifht)
  registerNodeType(ihfft)
  registerNodeType(ihfft2)
  registerNodeType(ihfftn)
  registerNodeType(iircombFilter)
  registerNodeType(iirdesignFilter)
  registerNodeType(iirfilterDesign)
  registerNodeType(iirnotchFilter)
  registerNodeType(iirpeakFilter)
  registerNodeType(impulseResponse)
  registerNodeType(interp1dNode)
  registerNodeType(interpnNode)
  registerNodeType(invwishartDist)
  registerNodeType(iqrStat)
  registerNodeType(irfft)
  registerNodeType(irfft2)
  registerNodeType(irfftn)
  registerNodeType(isotonicRegression)
}
