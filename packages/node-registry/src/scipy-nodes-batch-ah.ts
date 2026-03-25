import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const scipyIfftn: NodeTypeDefinition = { id: 'scipy.ifftn', name: 'IFFTN', category: 'transform', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [], python_handler: 'scipy_ifftn', tags: ['numpy', 'signal'] }

const scipyIfftshift: NodeTypeDefinition = { id: 'scipy.ifftshift', name: 'IFFTSHIFT', category: 'transform', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [], python_handler: 'scipy_ifftshift', tags: ['numpy', 'signal'] }

const scipyIfht: NodeTypeDefinition = { id: 'scipy.ifht', name: 'IFHT', category: 'transform', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [{ name: 'dln', type: 'number', default: 0.0 }, { name: 'mu', type: 'number', default: 0.0 }, { name: 'offset', type: 'number', default: 0.0 }], python_handler: 'scipy_ifht', tags: ['numpy', 'signal'] }

const scipyIhfft: NodeTypeDefinition = { id: 'scipy.ihfft', name: 'IHFFT', category: 'transform', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [], python_handler: 'scipy_ihfft', tags: ['numpy', 'signal'] }

const scipyIhfft2: NodeTypeDefinition = { id: 'scipy.ihfft2', name: 'IHFFT2', category: 'transform', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [], python_handler: 'scipy_ihfft2', tags: ['numpy', 'signal'] }

const scipyIhfftn: NodeTypeDefinition = { id: 'scipy.ihfftn', name: 'IHFFTN', category: 'transform', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [], python_handler: 'scipy_ihfftn', tags: ['numpy', 'signal'] }

const iircombFilter: NodeTypeDefinition = { id: 'scipy.iircomb_filter', name: 'IIR Comb Filter', category: 'signal', icon: 'f', inputs: [{ name: 'data', type: 'xy-data' }], outputs: [{ name: 'result', type: 'xy-data' }], params: [{ name: 'w0', type: 'number', default: 0.1 }, { name: 'q', type: 'number', default: 30 }, { name: 'ftype', type: 'select', options: ['notch', 'peak'], default: 'notch' }, { name: 'fs', type: 'number', default: 1.0 }], python_handler: 'iircomb_filter', tags: ['signal', 'filter'] }

const iirdesignFilter: NodeTypeDefinition = { id: 'scipy.iirdesign_filter', name: 'IIR Design Filter', category: 'signal', icon: 'f', inputs: [{ name: 'data', type: 'xy-data' }], outputs: [{ name: 'result', type: 'xy-data' }], params: [{ name: 'wp', type: 'number', default: 0.1 }, { name: 'ws', type: 'number', default: 0.15 }, { name: 'gpass', type: 'number', default: 3 }, { name: 'gstop', type: 'number', default: 40 }, { name: 'ftype', type: 'select', options: ['butter', 'cheby1', 'cheby2', 'ellip'], default: 'butter' }, { name: 'fs', type: 'number', default: 1.0 }], python_handler: 'iirdesign_filter', tags: ['signal', 'filter'] }

const iirfilterDesign: NodeTypeDefinition = { id: 'scipy.iirfilter_design', name: 'IIR Filter Design', category: 'signal', icon: 'f', inputs: [{ name: 'data', type: 'xy-data' }], outputs: [{ name: 'result', type: 'xy-data' }], params: [{ name: 'order', type: 'number', default: 4 }, { name: 'wn', type: 'number', default: 0.1 }, { name: 'btype', type: 'select', options: ['low', 'high', 'band', 'stop'], default: 'low' }, { name: 'ftype', type: 'select', options: ['butter', 'cheby1', 'cheby2', 'ellip'], default: 'butter' }, { name: 'rs', type: 'number', default: 40 }, { name: 'rp', type: 'number', default: 1 }, { name: 'fs', type: 'number', default: 1.0 }], python_handler: 'iirfilter_design', tags: ['signal', 'filter'] }

const iirnotchFilter: NodeTypeDefinition = { id: 'scipy.iirnotch_filter', name: 'IIR Notch Filter', category: 'signal', icon: 'f', inputs: [{ name: 'data', type: 'xy-data' }], outputs: [{ name: 'result', type: 'xy-data' }], params: [{ name: 'w0', type: 'number', default: 0.1 }, { name: 'q', type: 'number', default: 30 }, { name: 'fs', type: 'number', default: 1.0 }], python_handler: 'iirnotch_filter', tags: ['signal', 'filter'] }

const iirpeakFilter: NodeTypeDefinition = { id: 'scipy.iirpeak_filter', name: 'IIR Peak Filter', category: 'signal', icon: 'f', inputs: [{ name: 'data', type: 'xy-data' }], outputs: [{ name: 'result', type: 'xy-data' }], params: [{ name: 'w0', type: 'number', default: 0.1 }, { name: 'q', type: 'number', default: 30 }, { name: 'fs', type: 'number', default: 1.0 }], python_handler: 'iirpeak_filter', tags: ['signal', 'filter'] }

const impulseResponse: NodeTypeDefinition = { id: 'scipy.impulse_response', name: 'Impulse Response', category: 'signal', icon: 'f', inputs: [{ name: 'system_num', type: 'xy-data' }, { name: 'system_den', type: 'xy-data' }], outputs: [{ name: 't', type: 'xy-data' }, { name: 'response', type: 'xy-data' }], params: [{ name: 't_end', type: 'number', default: 1 }, { name: 'num_points', type: 'number', default: 200 }], python_handler: 'impulse_response', tags: ['signal', 'control'] }

const interp1d: NodeTypeDefinition = { id: 'scipy.interp1d', name: 'Interpolate 1D', category: 'interpolate', icon: 'f', inputs: [{ name: 'data', type: 'xy-data' }], outputs: [{ name: 'result', type: 'xy-data' }], params: [{ name: 'kind', type: 'select', options: ['linear', 'nearest', 'zero', 'slinear', 'quadratic', 'cubic'], default: 'linear' }, { name: 'num_points', type: 'number', default: 100 }], python_handler: 'interp1d', tags: ['interpolate', 'numpy'] }

const interpn: NodeTypeDefinition = { id: 'scipy.interpn', name: 'Interpolate N-D', category: 'interpolate', icon: 'f', inputs: [{ name: 'points', type: 'matrix-data' }, { name: 'values', type: 'matrix-data' }, { name: 'xi', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [{ name: 'method', type: 'select', options: ['linear', 'nearest'], default: 'linear' }], python_handler: 'interpn_handler', tags: ['interpolate', 'numpy'] }

const invwishart: NodeTypeDefinition = { id: 'scipy.invwishart', name: 'Inverse Wishart', category: 'stats', icon: 'f', inputs: [{ name: 'x', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'stats-result' }], params: [{ name: 'operation', type: 'select', options: ['sample', 'pdf', 'logpdf'], default: 'sample' }, { name: 'df', type: 'number', default: 5 }, { name: 'scale_json', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'size', type: 'number', default: 100 }], python_handler: 'invwishart_handler', tags: ['stats', 'distribution'] }

const iqr: NodeTypeDefinition = { id: 'scipy.iqr', name: 'Interquartile Range', category: 'stats', icon: 'f', inputs: [{ name: 'data', type: 'xy-data' }], outputs: [{ name: 'result', type: 'number' }], params: [], python_handler: 'iqr_handler', tags: ['stats', 'numpy'] }

const scipyIrfft: NodeTypeDefinition = { id: 'scipy.irfft', name: 'IRFFT', category: 'transform', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [], python_handler: 'scipy_irfft', tags: ['numpy', 'signal'] }

const scipyIrfft2: NodeTypeDefinition = { id: 'scipy.irfft2', name: 'IRFFT2', category: 'transform', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [], python_handler: 'scipy_irfft2', tags: ['numpy', 'signal'] }

const scipyIrfftn: NodeTypeDefinition = { id: 'scipy.irfftn', name: 'IRFFTN', category: 'transform', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data' }], outputs: [{ name: 'result', type: 'matrix-data' }], params: [], python_handler: 'scipy_irfftn', tags: ['numpy', 'signal'] }

const isotonicRegression: NodeTypeDefinition = { id: 'scipy.isotonic_regression', name: 'Isotonic Regression', category: 'optimize', icon: 'f', inputs: [{ name: 'data', type: 'xy-data' }], outputs: [{ name: 'isotonic_result', type: 'xy-data' }], params: [{ name: 'increasing', type: 'select', options: ['true', 'false'], default: 'true' }], python_handler: 'isotonic_regression', tags: ['optimize', 'regression'] }

export function registerScipyBatchAh() {
  registerNodeType(scipyIfftn)
  registerNodeType(scipyIfftshift)
  registerNodeType(scipyIfht)
  registerNodeType(scipyIhfft)
  registerNodeType(scipyIhfft2)
  registerNodeType(scipyIhfftn)
  registerNodeType(iircombFilter)
  registerNodeType(iirdesignFilter)
  registerNodeType(iirfilterDesign)
  registerNodeType(iirnotchFilter)
  registerNodeType(iirpeakFilter)
  registerNodeType(impulseResponse)
  registerNodeType(interp1d)
  registerNodeType(interpn)
  registerNodeType(invwishart)
  registerNodeType(iqr)
  registerNodeType(scipyIrfft)
  registerNodeType(scipyIrfft2)
  registerNodeType(scipyIrfftn)
  registerNodeType(isotonicRegression)
}
