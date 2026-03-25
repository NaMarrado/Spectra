import { NodeTypeDefinition, registerNodeType } from './registry';

const wasserstein_distance_nd: NodeTypeDefinition = { id: 'scipy/wasserstein_distance_nd', label: 'Wasserstein Distance ND', description: 'Compute Wasserstein/Earthmover distance between two empirical distributions in n-dimensional space', category: 'scipy.stats', tags: ['scipy', 'statistics'], inputs: [{ id: 'u', label: 'Distribution U', type: 'matrix-data', required: true }, { id: 'v', label: 'Distribution V', type: 'matrix-data', required: true }], outputs: [{ id: 'result', label: 'Distance Result', type: 'stats-result' }], params: [] };

const weightedtau: NodeTypeDefinition = { id: 'scipy/weightedtau', label: 'Weighted Tau', description: 'Compute weighted Kendall tau correlation coefficient', category: 'scipy.stats', tags: ['scipy', 'statistics', 'correlation'], inputs: [{ id: 'x', label: 'X Data', type: 'xy-data', required: true }, { id: 'y', label: 'Y Data', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'Correlation Result', type: 'stats-result' }], params: [] };

const welch: NodeTypeDefinition = { id: 'scipy/welch', label: 'Welch PSD', description: 'Estimate power spectral density using Welch method', category: 'scipy.signal', tags: ['scipy', 'signal', 'spectral'], inputs: [{ id: 'data', label: 'Input Signal', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'Power Spectrum', type: 'spectrum-result' }], params: [{ id: 'fs', label: 'Sampling Frequency', type: 'number', required: true, default: 1.0 }, { id: 'nperseg', label: 'Segment Length', type: 'number', required: true, default: 256 }, { id: 'window', label: 'Window Type', type: 'select', required: true, default: 'hann', options: ['hann', 'hamming', 'blackman', 'bartlett'] }] };

const wiener_filter: NodeTypeDefinition = { id: 'scipy/wiener_filter', label: 'Wiener Filter', description: 'Apply Wiener filter to reduce noise in signal or image', category: 'scipy.signal', tags: ['scipy', 'signal', 'filtering'], inputs: [{ id: 'data', label: 'Input Data', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'Filtered Data', type: 'xy-data' }], params: [{ id: 'mysize', label: 'Filter Size', type: 'number', required: true, default: 3 }, { id: 'noise', label: 'Noise Power', type: 'number', required: false, default: null }] };

const wilcoxon: NodeTypeDefinition = { id: 'scipy/wilcoxon', label: 'Wilcoxon Test', description: 'Perform Wilcoxon signed-rank test for paired samples', category: 'scipy.stats', tags: ['scipy', 'statistics', 'hypothesis-testing'], inputs: [{ id: 'x', label: 'First Sample', type: 'xy-data', required: true }, { id: 'y_data', label: 'Second Sample', type: 'xy-data', required: false }], outputs: [{ id: 'result', label: 'Test Result', type: 'stats-result' }], params: [{ id: 'alternative', label: 'Tail Type', type: 'select', required: true, default: 'two-sided', options: ['two-sided', 'greater', 'less'] }, { id: 'method', label: 'Calculation Method', type: 'select', required: true, default: 'auto', options: ['auto', 'exact', 'approx'] }] };

const wishart: NodeTypeDefinition = { id: 'scipy/wishart', label: 'Wishart Distribution', description: 'Wishart distribution for random matrix generation and density evaluation', category: 'scipy.stats', tags: ['scipy', 'statistics', 'distribution'], inputs: [{ id: 'x', label: 'Evaluation Points', type: 'matrix-data', required: false }], outputs: [{ id: 'result', label: 'Distribution Result', type: 'stats-result' }], params: [{ id: 'operation', label: 'Operation', type: 'select', required: true, default: 'sample', options: ['sample', 'pdf', 'logpdf'] }, { id: 'df', label: 'Degrees of Freedom', type: 'number', required: true, default: 5 }, { id: 'scale_json', label: 'Scale Matrix (JSON)', type: 'text', required: true, default: '[[1, 0], [0, 1]]' }, { id: 'size', label: 'Sample Size', type: 'number', required: true, default: 100 }] };

const yeojohnson: NodeTypeDefinition = { id: 'scipy/yeojohnson', label: 'Yeo-Johnson Transform', description: 'Apply Yeo-Johnson power transformation to stabilize variance', category: 'scipy.stats', tags: ['scipy', 'statistics', 'transformation'], inputs: [{ id: 'data', label: 'Input Data', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'Transformation Result', type: 'stats-result' }], params: [] };

const zmap: NodeTypeDefinition = { id: 'scipy/zmap', label: 'Z-Map', description: 'Compute z-scores for one array relative to another', category: 'scipy.stats', tags: ['scipy', 'statistics', 'normalization'], inputs: [{ id: 'scores', label: 'Score Data', type: 'xy-data', required: true }, { id: 'compare', label: 'Comparison Data', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'Z-Scores', type: 'xy-data' }], params: [] };

const zoom_fft: NodeTypeDefinition = { id: 'scipy/zoom_fft_signal', label: 'Zoom FFT', description: 'Compute zoomed FFT on a specified frequency range', category: 'scipy.signal', tags: ['scipy', 'signal', 'fft'], inputs: [{ id: 'data', label: 'Input Signal', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'Complex FFT Result', type: 'spectrum-result' }], params: [{ id: 'fn', label: 'Frequency Zoom Factor', type: 'number', required: true, default: 2 }, { id: 'm', label: 'Points in Transform', type: 'number', required: false, default: null }, { id: 'f1', label: 'Start Frequency', type: 'number', required: true, default: 0 }, { id: 'f2', label: 'End Frequency', type: 'number', required: false, default: null }, { id: 'fs', label: 'Sampling Frequency', type: 'number', required: true, default: 2 }] };

const zscore: NodeTypeDefinition = { id: 'scipy/zscore', label: 'Z-Score', description: 'Compute standardized z-scores for array elements', category: 'scipy.stats', tags: ['scipy', 'statistics', 'normalization'], inputs: [{ id: 'data', label: 'Input Data', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'Z-Scores', type: 'xy-data' }], params: [] };

export function registerScipyBatchBr() {
  registerNodeType(wasserstein_distance_nd);
  registerNodeType(weightedtau);
  registerNodeType(welch);
  registerNodeType(wiener_filter);
  registerNodeType(wilcoxon);
  registerNodeType(wishart);
  registerNodeType(yeojohnson);
  registerNodeType(zmap);
  registerNodeType(zoom_fft);
  registerNodeType(zscore);
}
