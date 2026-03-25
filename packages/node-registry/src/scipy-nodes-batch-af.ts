import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const scipyFht: NodeTypeDefinition = { id: 'scipy.fht', name: 'FHT', category: 'analysis', icon: 'f', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Result', required: false }], params: [{ name: 'dln', label: 'dln', type: 'number', default: 0.0 }, { name: 'mu', label: 'mu', type: 'number', default: 0.0 }, { name: 'offset', label: 'offset', type: 'number', default: 0.0 }], python_handler: 'scipy_fht', tags: ['scipy', 'numpy'] }

const scipyFhtoffset: NodeTypeDefinition = { id: 'scipy.fhtoffset', name: 'FHT Offset', category: 'analysis', icon: 'f', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'dln', label: 'dln', type: 'number', default: 0.0 }, { name: 'mu', label: 'mu', type: 'number', default: 0.0 }], python_handler: 'scipy_fhtoffset', tags: ['scipy'] }

const filtfiltApply: NodeTypeDefinition = { id: 'scipy.filtfilt_apply', name: 'Filtfilt', category: 'analysis', icon: 'f', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }, { name: 'coeffs_b', type: 'xy-data', label: 'Coefficients B', required: true }, { name: 'coeffs_a', type: 'xy-data', label: 'Coefficients A', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Filtered', required: false }], params: [], python_handler: 'filtfilt_apply', tags: ['scipy', 'numpy'] }

const firlsFilter: NodeTypeDefinition = { id: 'scipy.firls_filter', name: 'FIRLS', category: 'analysis', icon: 'f', inputs: [], outputs: [{ name: 'coefficients', type: 'xy-data', label: 'Coefficients', required: false }], params: [{ name: 'numtaps', label: 'numtaps', type: 'number', default: 51 }, { name: 'bands_json', label: 'bands', type: 'text', default: '[0, 0.5, 1]' }, { name: 'desired_json', label: 'desired', type: 'text', default: '[1, 0]' }, { name: 'fs', label: 'fs', type: 'number', default: 1.0 }], python_handler: 'firls_filter', tags: ['scipy', 'numpy'] }

const firwin2dFilter: NodeTypeDefinition = { id: 'scipy.firwin_2d_filter', name: 'FIRwin 2D', category: 'analysis', icon: 'f', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'numtaps', label: 'numtaps', type: 'number', default: 11 }, { name: 'cutoff', label: 'cutoff', type: 'number', default: 0.1 }, { name: 'window', label: 'window', type: 'select', default: 'hamming', options: ['hamming', 'hann', 'blackman', 'bartlett'] }, { name: 'fs', label: 'fs', type: 'number', default: 1.0 }], python_handler: 'firwin_2d_filter', tags: ['scipy', 'numpy'] }

const firwinFilter: NodeTypeDefinition = { id: 'scipy.firwin_filter', name: 'FIRwin', category: 'analysis', icon: 'f', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Filtered', required: false }], params: [{ name: 'numtaps', label: 'numtaps', type: 'number', default: 51 }, { name: 'cutoff', label: 'cutoff', type: 'number', default: 0.1 }, { name: 'window', label: 'window', type: 'select', default: 'hamming', options: ['hamming', 'hann', 'blackman', 'bartlett'] }, { name: 'pass_zero', label: 'pass_zero', type: 'select', default: 'true', options: ['true', 'false'] }, { name: 'fs', label: 'fs', type: 'number', default: 1.0 }], python_handler: 'firwin_filter', tags: ['scipy', 'numpy'] }

const firwin2Filter: NodeTypeDefinition = { id: 'scipy.firwin2_filter', name: 'FIRwin2', category: 'analysis', icon: 'f', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Filtered', required: false }], params: [{ name: 'numtaps', label: 'numtaps', type: 'number', default: 51 }, { name: 'freq_json', label: 'frequencies', type: 'text', default: '[0, 0.5, 1]' }, { name: 'gain_json', label: 'gains', type: 'text', default: '[1, 1, 0]' }, { name: 'window', label: 'window', type: 'select', default: 'hamming', options: ['hamming', 'hann', 'blackman', 'bartlett'] }, { name: 'fs', label: 'fs', type: 'number', default: 1.0 }], python_handler: 'firwin2_filter', tags: ['scipy', 'numpy'] }

const fisherExact: NodeTypeDefinition = { id: 'scipy.fisher_exact', name: 'Fisher Exact', category: 'analysis', icon: 'f', inputs: [{ name: 'table', type: 'matrix-data', label: 'Contingency Table', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'alternative', label: 'alternative', type: 'select', default: 'two-sided', options: ['two-sided', 'less', 'greater'] }], python_handler: 'fisher_exact_handler', tags: ['scipy'] }

const fitHandler: NodeTypeDefinition = { id: 'scipy.fit', name: 'Distribution Fit', category: 'analysis', icon: 'f', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'fit-result', label: 'Fit Result', required: false }], params: [{ name: 'dist', label: 'distribution', type: 'select', default: 'norm', options: ['norm', 'expon', 'gamma', 'beta', 'lognorm'] }], python_handler: 'fit_handler', tags: ['scipy'] }

const fixedPoint: NodeTypeDefinition = { id: 'scipy.fixed_point', name: 'Fixed Point', category: 'solvers', icon: 'f', inputs: [], outputs: [{ name: 'fixed_point_result', type: 'number', label: 'Result', required: false }], params: [{ name: 'expression', label: 'expression', type: 'text', default: 'x**2' }, { name: 'x0', label: 'x0', type: 'number', default: 0.5 }, { name: 'maxiter', label: 'maxiter', type: 'number', default: 500 }], python_handler: 'fixed_point', tags: ['scipy'] }

const fixedQuad: NodeTypeDefinition = { id: 'scipy.fixed_quad', name: 'Fixed Quad', category: 'solvers', icon: 'f', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'expression', label: 'expression', type: 'text', default: 'x**2' }, { name: 'a', label: 'a', type: 'number', default: 0 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'n', label: 'n', type: 'number', default: 5 }], python_handler: 'fixed_quad', tags: ['scipy'] }

const fligner: NodeTypeDefinition = { id: 'scipy.fligner', name: 'Fligner-Killeen', category: 'analysis', icon: 'f', inputs: [{ name: 'sample1', type: 'xy-data', label: 'Sample 1', required: true }, { name: 'sample2', type: 'xy-data', label: 'Sample 2', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'center', label: 'center', type: 'select', default: 'median', options: ['median', 'mean'] }], python_handler: 'fligner_handler', tags: ['scipy'] }

const fractionalMatrixPower: NodeTypeDefinition = { id: 'scipy.fractional_matrix_power', name: 'Fractional Matrix Power', category: 'solvers', icon: 'f', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'fractional_matrix_power_handler', tags: ['scipy', 'numpy'] }

const freqsResponse: NodeTypeDefinition = { id: 'scipy.freqs_response', name: 'Frequency Response (s)', category: 'analysis', icon: 'f', inputs: [{ name: 'b', type: 'xy-data', label: 'Numerator', required: true }, { name: 'a', type: 'xy-data', label: 'Denominator', required: true }], outputs: [{ name: 'frequencies', type: 'xy-data', label: 'Frequencies', required: false }, { name: 'magnitude', type: 'xy-data', label: 'Magnitude', required: true }, { name: 'phase', type: 'xy-data', label: 'Phase', required: true }], params: [{ name: 'worN', label: 'worN', type: 'number', default: 200 }], python_handler: 'freqs_response', tags: ['scipy', 'numpy'] }

const freqzResponse: NodeTypeDefinition = { id: 'scipy.freqz_response', name: 'Frequency Response (z)', category: 'analysis', icon: 'f', inputs: [{ name: 'b', type: 'xy-data', label: 'Numerator', required: true }, { name: 'a', type: 'xy-data', label: 'Denominator', required: true }], outputs: [{ name: 'frequencies', type: 'xy-data', label: 'Frequencies', required: false }, { name: 'magnitude', type: 'xy-data', label: 'Magnitude', required: true }, { name: 'phase', type: 'xy-data', label: 'Phase', required: true }], params: [{ name: 'worN', label: 'worN', type: 'number', default: 512 }, { name: 'fs', label: 'fs', type: 'number', default: 0 }], python_handler: 'freqz_response', tags: ['scipy', 'numpy'] }

const freqzSosResponse: NodeTypeDefinition = { id: 'scipy.freqz_sos_response', name: 'Frequency Response (SOS)', category: 'analysis', icon: 'f', inputs: [{ name: 'sos', type: 'matrix-data', label: 'Second-Order Sections', required: true }], outputs: [{ name: 'frequencies', type: 'xy-data', label: 'Frequencies', required: false }, { name: 'magnitude', type: 'xy-data', label: 'Magnitude', required: true }, { name: 'phase', type: 'xy-data', label: 'Phase', required: true }], params: [{ name: 'worN', label: 'worN', type: 'number', default: 512 }, { name: 'fs', label: 'fs', type: 'number', default: 0 }], python_handler: 'freqz_sos_response', tags: ['scipy', 'numpy'] }

const friedmanchisquare: NodeTypeDefinition = { id: 'scipy.friedmanchisquare', name: 'Friedman Chi-Square', category: 'analysis', icon: 'f', inputs: [{ name: 'sample1', type: 'xy-data', label: 'Sample 1', required: true }, { name: 'sample2', type: 'xy-data', label: 'Sample 2', required: true }, { name: 'sample3', type: 'xy-data', label: 'Sample 3', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'friedmanchisquare_handler', tags: ['scipy'] }

const gamma: NodeTypeDefinition = { id: 'scipy.gamma', name: 'Gamma Function', category: 'utility', icon: 'f', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'value', label: 'value', type: 'number', default: 1.0 }, { name: 'function', label: 'function', type: 'select', default: 'gamma', options: ['gamma', 'gammaln'] }], python_handler: 'gamma_func', tags: ['scipy'] }

const gammatoneFilter: NodeTypeDefinition = { id: 'scipy.gammatone_filter', name: 'Gammatone', category: 'analysis', icon: 'f', inputs: [], outputs: [{ name: 'coefficients', type: 'xy-data', label: 'Coefficients', required: false }, { name: 'b', type: 'xy-data', label: 'B (IIR)', required: true }, { name: 'a', type: 'xy-data', label: 'A (IIR)', required: true }], params: [{ name: 'freq', label: 'freq', type: 'number', default: 440 }, { name: 'ftype', label: 'ftype', type: 'select', default: 'fir', options: ['fir', 'iir'] }, { name: 'order', label: 'order', type: 'number', default: 4 }, { name: 'numtaps', label: 'numtaps', type: 'number', default: 100 }, { name: 'fs', label: 'fs', type: 'number', default: 16000 }], python_handler: 'gammatone_filter', tags: ['scipy', 'numpy'] }

const gaussianKde: NodeTypeDefinition = { id: 'scipy.gaussian_kde', name: 'Gaussian KDE', category: 'analysis', icon: 'f', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Result', required: false }], params: [{ name: 'bw_method', label: 'bw_method', type: 'select', default: 'scott', options: ['scott', 'silverman'] }, { name: 'num_points', label: 'num_points', type: 'number', default: 200 }], python_handler: 'gaussian_kde_handler', tags: ['scipy'] }

export function registerScipyBatchAf() {
  registerNodeType(scipyFht)
  registerNodeType(scipyFhtoffset)
  registerNodeType(filtfiltApply)
  registerNodeType(firlsFilter)
  registerNodeType(firwin2dFilter)
  registerNodeType(firwinFilter)
  registerNodeType(firwin2Filter)
  registerNodeType(fisherExact)
  registerNodeType(fitHandler)
  registerNodeType(fixedPoint)
  registerNodeType(fixedQuad)
  registerNodeType(fligner)
  registerNodeType(fractionalMatrixPower)
  registerNodeType(freqsResponse)
  registerNodeType(freqzResponse)
  registerNodeType(freqzSosResponse)
  registerNodeType(friedmanchisquare)
  registerNodeType(gamma)
  registerNodeType(gammatoneFilter)
  registerNodeType(gaussianKde)
}
