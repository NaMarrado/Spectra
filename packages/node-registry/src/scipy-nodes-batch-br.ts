import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const wassersteinDistanceNd: NodeTypeDefinition = { id: 'scipy.wasserstein-distance-nd', name: 'Wasserstein Distance N-D', category: 'statistics', icon: 'W', inputs: [{ name: 'u', type: 'matrix-data', label: 'U', required: true }, { name: 'v', type: 'matrix-data', label: 'V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'wasserstein_distance_nd', tags: ['mathematics'] }

const weightedtau: NodeTypeDefinition = { id: 'scipy.weightedtau', name: 'Weighted Kendall Tau', category: 'statistics', icon: 'W', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'weightedtau', tags: ['mathematics'] }

const welch: NodeTypeDefinition = { id: 'scipy.welch', name: 'Welch PSD', category: 'signal-processing', icon: 'W', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'spectrum-result', label: 'PSD', required: false }], params: [{ name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }, { name: 'nperseg', label: 'Segment', type: 'number', default: 256 }, { name: 'window', label: 'Window', type: 'select', default: 'hann', options: [{ label: 'Hann', value: 'hann' }, { label: 'Hamming', value: 'hamming' }, { label: 'Blackman', value: 'blackman' }] }], python_handler: 'welch_psd', tags: ['mathematics'] }

const wienerFilter: NodeTypeDefinition = { id: 'scipy.wiener-filter', name: 'Wiener Filter', category: 'signal-processing', icon: 'W', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'mysize', label: 'Size', type: 'number', default: 3 }, { name: 'noise', label: 'Noise Power', type: 'number', default: 0 }], python_handler: 'wiener_filter', tags: ['mathematics'] }

const wilcoxon: NodeTypeDefinition = { id: 'scipy.wilcoxon', name: 'Wilcoxon Signed-Rank', category: 'statistics', icon: 'W', inputs: [{ name: 'x', type: 'matrix-data', label: 'Sample', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided', options: [{ label: 'Two-sided', value: 'two-sided' }, { label: 'Less', value: 'less' }, { label: 'Greater', value: 'greater' }] }, { name: 'method', label: 'Method', type: 'select', default: 'auto', options: [{ label: 'Auto', value: 'auto' }, { label: 'Exact', value: 'exact' }, { label: 'Approx', value: 'approx' }] }], python_handler: 'wilcoxon', tags: ['mathematics'] }

const wishart: NodeTypeDefinition = { id: 'scipy.wishart', name: 'Wishart Distribution', category: 'statistics', icon: 'W', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'Log-PDF', value: 'logpdf' }] }, { name: 'df', label: 'DF', type: 'number', default: 5 }, { name: 'scale_json', label: 'Scale', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'size', label: 'Size', type: 'number', default: 100 }], python_handler: 'wishart', tags: ['mathematics'] }

const yeojohnson: NodeTypeDefinition = { id: 'scipy.yeojohnson', name: 'Yeo-Johnson Transform', category: 'statistics', icon: 'Y', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Transformed', required: false }], params: [], python_handler: 'yeojohnson', tags: ['mathematics'] }

const zmap: NodeTypeDefinition = { id: 'scipy.zmap', name: 'Z-Map', category: 'statistics', icon: 'Z', inputs: [{ name: 'scores', type: 'matrix-data', label: 'Scores', required: true }, { name: 'compare', type: 'matrix-data', label: 'Compare', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Z-Scores', required: false }], params: [], python_handler: 'zmap', tags: ['mathematics'] }

const zoomFftSignal: NodeTypeDefinition = { id: 'scipy.zoom-fft', name: 'Zoom FFT', category: 'transforms', icon: 'Z', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'FFT', required: false }], params: [{ name: 'fn', label: 'Zoom', type: 'number', default: 2 }, { name: 'f1', label: 'Start Freq', type: 'number', default: 0 }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 2 }], python_handler: 'zoom_fft_signal', tags: ['mathematics'] }

const zscore: NodeTypeDefinition = { id: 'scipy.zscore', name: 'Z-Score', category: 'statistics', icon: 'Z', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Z-Scores', required: false }], params: [], python_handler: 'zscore', tags: ['mathematics'] }

export function registerScipyBatchBr() {
  registerNodeType(wassersteinDistanceNd)
  registerNodeType(weightedtau)
  registerNodeType(welch)
  registerNodeType(wienerFilter)
  registerNodeType(wilcoxon)
  registerNodeType(wishart)
  registerNodeType(yeojohnson)
  registerNodeType(zmap)
  registerNodeType(zoomFftSignal)
  registerNodeType(zscore)
}
