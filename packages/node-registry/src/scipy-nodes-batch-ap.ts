import { NodeTypeDefinition, registerNodeType } from './registry';

const orthogonalProcrustes: NodeTypeDefinition = { id: 'scipy.orthogonal-procrustes', name: 'Orthogonal Procrustes', category: 'linear-algebra', icon: 'O', inputs: [{ name: 'A', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'B', type: 'matrix-data', label: 'Matrix B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'orthogonal_procrustes_handler', tags: ['scipy', 'linear-algebra'] };

const pRoots: NodeTypeDefinition = { id: 'scipy.p-roots', name: 'P Roots', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 10 }], python_handler: 'p_roots', tags: ['scipy', 'special-functions'] };

const padeApprox: NodeTypeDefinition = { id: 'scipy.pade-approximation', name: 'Pade Approximation', category: 'approximation', icon: 'P', inputs: [{ name: 'coefficients', type: 'matrix-data', label: 'Coefficients', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'm', label: 'M (numerator degree)', type: 'number', default: 1 }, { name: 'n', label: 'N (denominator degree)', type: 'number', default: 1 }], python_handler: 'pade_approx', tags: ['scipy', 'approximation'] };

const pageTrendTest: NodeTypeDefinition = { id: 'scipy.page-trend-test', name: 'Page Trend Test', category: 'statistics', icon: 'P', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'auto' }], python_handler: 'page_trend_test_handler', tags: ['scipy', 'statistics'] };

const pchipInterpolator: NodeTypeDefinition = { id: 'scipy.pchip-interpolator', name: 'PCHIP Interpolator', category: 'interpolation', icon: 'I', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Result', required: false }], params: [{ name: 'num_points', label: 'Number of Points', type: 'number', default: 100 }], python_handler: 'pchip_interpolator', tags: ['scipy', 'interpolation'] };

const pearsonr: NodeTypeDefinition = { id: 'scipy.pearson-correlation', name: 'Pearson Correlation', category: 'statistics', icon: 'C', inputs: [{ name: 'x', type: 'matrix-data', label: 'X Data', required: true }, { name: 'y', type: 'matrix-data', label: 'Y Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'pearsonr', tags: ['scipy', 'statistics'] };

const percentileOfScore: NodeTypeDefinition = { id: 'scipy.percentile-of-score', name: 'Percentile of Score', category: 'statistics', icon: 'P', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'score', label: 'Score', type: 'number', default: 0 }], python_handler: 'percentileofscore_handler', tags: ['scipy', 'statistics'] };

const periodogramPsd: NodeTypeDefinition = { id: 'scipy.periodogram-psd', name: 'Periodogram PSD', category: 'signal-processing', icon: 'P', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal Data', required: true }], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Result', required: false }], params: [{ name: 'fs', label: 'Sampling Frequency', type: 'number', default: 1.0 }, { name: 'window', label: 'Window', type: 'select', default: 'hann' }, { name: 'scaling', label: 'Scaling', type: 'select', default: 'density' }], python_handler: 'periodogram_psd', tags: ['scipy', 'signal-processing'] };

const permutationTest: NodeTypeDefinition = { id: 'scipy.permutation-test', name: 'Permutation Test', category: 'statistics', icon: 'P', inputs: [{ name: 'sample1', type: 'matrix-data', label: 'Sample 1', required: true }, { name: 'sample2', type: 'matrix-data', label: 'Sample 2', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'statistic_func', label: 'Statistic Function', type: 'select', default: 'mean_diff' }, { name: 'n_resamples', label: 'Number of Resamples', type: 'number', default: 9999 }, { name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided' }], python_handler: 'permutation_test_handler', tags: ['scipy', 'statistics'] };

const placePoles: NodeTypeDefinition = { id: 'scipy.place-poles-control', name: 'Place Poles Control', category: 'control-systems', icon: 'P', inputs: [{ name: 'A', type: 'matrix-data', label: 'State Matrix A', required: true }, { name: 'B', type: 'matrix-data', label: 'Input Matrix B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'poles_json', label: 'Poles (JSON)', type: 'text', default: '[]' }], python_handler: 'place_poles_control', tags: ['scipy', 'control-systems'] };

const pmean: NodeTypeDefinition = { id: 'scipy.pmean', name: 'Power Mean', category: 'statistics', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'p', label: 'Power P', type: 'number', default: 2 }], python_handler: 'pmean_handler', tags: ['scipy', 'statistics'] };

const pointbiserialr: NodeTypeDefinition = { id: 'scipy.pointbiserial-correlation', name: 'Point-Biserial Correlation', category: 'statistics', icon: 'C', inputs: [{ name: 'x', type: 'matrix-data', label: 'X Data', required: true }, { name: 'y', type: 'matrix-data', label: 'Y Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'pointbiserialr_handler', tags: ['scipy', 'statistics'] };

const poissonMeansTest: NodeTypeDefinition = { id: 'scipy.poisson-means-test', name: 'Poisson Means Test', category: 'statistics', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'k1', label: 'K1 (count 1)', type: 'number', default: 5 }, { name: 'n1', label: 'N1 (exposure 1)', type: 'number', default: 10 }, { name: 'k2', label: 'K2 (count 2)', type: 'number', default: 8 }, { name: 'n2', label: 'N2 (exposure 2)', type: 'number', default: 12 }, { name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided' }], python_handler: 'poisson_means_test_handler', tags: ['scipy', 'statistics'] };

const polar: NodeTypeDefinition = { id: 'scipy.polar-decomposition', name: 'Polar Decomposition', category: 'linear-algebra', icon: 'P', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'side', label: 'Side', type: 'select', default: 'right' }], python_handler: 'polar', tags: ['scipy', 'linear-algebra'] };

const powerDivergence: NodeTypeDefinition = { id: 'scipy.power-divergence', name: 'Power Divergence', category: 'statistics', icon: 'P', inputs: [{ name: 'observed', type: 'matrix-data', label: 'Observed', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'expected_json', label: 'Expected (JSON)', type: 'text', default: '' }, { name: 'lambda_param', label: 'Lambda', type: 'select', default: 'pearson' }], python_handler: 'power_divergence_handler', tags: ['scipy', 'statistics'] };

const prevFastLen: NodeTypeDefinition = { id: 'scipy.prev-fast-len', name: 'Previous Fast FFT Length', category: 'fft', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'target', label: 'Target', type: 'number', default: 1 }], python_handler: 'scipy_prev_fast_len', tags: ['scipy', 'fft'] };

const psRoots: NodeTypeDefinition = { id: 'scipy.ps-roots', name: 'PS Roots', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 10 }, { name: 'p', label: 'P', type: 'number', default: 1.0 }, { name: 'q', label: 'Q', type: 'number', default: 1.0 }], python_handler: 'ps_roots', tags: ['scipy', 'special-functions'] };

const qmcQuad: NodeTypeDefinition = { id: 'scipy.qmc-quad', name: 'QMC Quadrature', category: 'integration', icon: 'Q', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'expression', label: 'Expression', type: 'text', default: 'x*y' }, { name: 'a_json', label: 'Lower Bounds (JSON)', type: 'text', default: '[0, 0]' }, { name: 'b_json', label: 'Upper Bounds (JSON)', type: 'text', default: '[1, 1]' }, { name: 'n_points', label: 'Number of Points', type: 'number', default: 1024 }], python_handler: 'qmc_quad', tags: ['scipy', 'integration'] };

const qrDelete: NodeTypeDefinition = { id: 'scipy.qr-delete', name: 'QR Delete', category: 'linear-algebra', icon: 'Q', inputs: [{ name: 'Q', type: 'matrix-data', label: 'Q Matrix', required: true }, { name: 'R', type: 'matrix-data', label: 'R Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'k', label: 'Index K', type: 'number', default: 0 }, { name: 'p', label: 'Number P', type: 'number', default: 1 }, { name: 'which', label: 'Which', type: 'select', default: 'row' }], python_handler: 'qr_delete_handler', tags: ['scipy', 'linear-algebra'] };

const qrInsert: NodeTypeDefinition = { id: 'scipy.qr-insert', name: 'QR Insert', category: 'linear-algebra', icon: 'Q', inputs: [{ name: 'Q', type: 'matrix-data', label: 'Q Matrix', required: true }, { name: 'R', type: 'matrix-data', label: 'R Matrix', required: true }, { name: 'u', type: 'matrix-data', label: 'Vector U', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'k', label: 'Index K', type: 'number', default: 0 }, { name: 'which', label: 'Which', type: 'select', default: 'row' }], python_handler: 'qr_insert_handler', tags: ['scipy', 'linear-algebra'] };

export function registerScipyBatchAp() {
  registerNodeType(orthogonalProcrustes);
  registerNodeType(pRoots);
  registerNodeType(padeApprox);
  registerNodeType(pageTrendTest);
  registerNodeType(pchipInterpolator);
  registerNodeType(pearsonr);
  registerNodeType(percentileOfScore);
  registerNodeType(periodogramPsd);
  registerNodeType(permutationTest);
  registerNodeType(placePoles);
  registerNodeType(pmean);
  registerNodeType(pointbiserialr);
  registerNodeType(poissonMeansTest);
  registerNodeType(polar);
  registerNodeType(powerDivergence);
  registerNodeType(prevFastLen);
  registerNodeType(psRoots);
  registerNodeType(qmcQuad);
  registerNodeType(qrDelete);
  registerNodeType(qrInsert);
}
