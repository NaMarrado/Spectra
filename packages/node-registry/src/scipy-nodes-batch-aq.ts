import { registerNodeType, type NodeTypeDefinition } from '@spectra/graph-engine';

const qrMultiply: NodeTypeDefinition = { id: 'scipy/qr_multiply', name: 'QR Multiply', category: 'scipy.linalg', inputs: [{ name: 'a', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'c', type: 'matrix-data', label: 'Matrix C', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'left', options: ['left', 'right'] }] };

const qrUpdate: NodeTypeDefinition = { id: 'scipy/qr_update', name: 'QR Update', category: 'scipy.linalg', inputs: [{ name: 'Q', type: 'matrix-data', label: 'Q Matrix', required: true }, { name: 'R', type: 'matrix-data', label: 'R Matrix', required: true }, { name: 'u', type: 'matrix-data', label: 'Vector u', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector v', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [] };

const quad: NodeTypeDefinition = { id: 'scipy/quad', name: 'Integrate (Quad)', category: 'scipy.integrate', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Integral Value' }, { name: 'error', type: 'number', label: 'Error Estimate' }], params: [{ name: 'expression', label: 'Expression', type: 'text', default: 'x**2' }, { name: 'lower', label: 'Lower Bound', type: 'number', default: 0 }, { name: 'upper', label: 'Upper Bound', type: 'number', default: 1 }] };

const quadVec: NodeTypeDefinition = { id: 'scipy/quad_vec', name: 'Integrate Vectorized (Quad Vec)', category: 'scipy.integrate', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Integral Values' }, { name: 'error', type: 'number', label: 'Error Estimate' }], params: [{ name: 'expression', label: 'Expression', type: 'text', default: 'np.array([x, x**2])' }, { name: 'a', label: 'Lower Bound', type: 'number', default: 0 }, { name: 'b', label: 'Upper Bound', type: 'number', default: 1 }] };

const quadraticAssignment: NodeTypeDefinition = { id: 'scipy/quadratic_assignment', name: 'Quadratic Assignment', category: 'scipy.optimize', inputs: [{ name: 'A', type: 'matrix-data', label: 'Cost Matrix A', required: true }, { name: 'B', type: 'matrix-data', label: 'Cost Matrix B', required: true }], outputs: [{ name: 'result', type: 'optimization-result', label: 'Assignment Result' }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'faq', options: ['faq', '2opt'] }] };

const quantileTest: NodeTypeDefinition = { id: 'scipy/quantile_test', name: 'Quantile Test', category: 'scipy.stats', inputs: [{ name: 'data', type: 'any', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result' }], params: [{ name: 'q', label: 'Quantile', type: 'number', default: 0.5 }, { name: 'p', label: 'Probability', type: 'number', default: 0.5 }, { name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided', options: ['two-sided', 'less', 'greater'] }] };

const randomCorrelation: NodeTypeDefinition = { id: 'scipy/random_correlation', name: 'Random Correlation', category: 'scipy.stats', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Correlation Matrix' }], params: [{ name: 'eigs_json', label: 'Eigenvalues (JSON)', type: 'text', default: '[1, 1, 1]' }, { name: 'seed', label: 'Random Seed', type: 'number', default: null }] };

const randomTable: NodeTypeDefinition = { id: 'scipy/random_table', name: 'Random Table', category: 'scipy.stats', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Contingency Table' }], params: [{ name: 'row_json', label: 'Row Margins (JSON)', type: 'text', default: '[1, 2, 3]' }, { name: 'col_json', label: 'Column Margins (JSON)', type: 'text', default: '[2, 1, 3]' }] };

const rankdata: NodeTypeDefinition = { id: 'scipy/rankdata', name: 'Rank Data', category: 'scipy.stats', inputs: [{ name: 'data', type: 'any', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Ranked Data' }], params: [{ name: 'method', label: 'Ranking Method', type: 'select', default: 'average', options: ['average', 'min', 'max', 'dense', 'ordinal'] }] };

const ranksums: NodeTypeDefinition = { id: 'scipy/ranksums', name: 'Wilcoxon Rank Sum Test', category: 'scipy.stats', inputs: [{ name: 'x', type: 'matrix-data', label: 'Sample X', required: true }, { name: 'y', type: 'matrix-data', label: 'Sample Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result' }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided', options: ['two-sided', 'less', 'greater'] }] };

const regularGridInterpolator: NodeTypeDefinition = { id: 'scipy/regular_grid_interpolator', name: 'Regular Grid Interpolator', category: 'scipy.interpolate', inputs: [{ name: 'grid_data', type: 'any', label: 'Grid Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Interpolated Values' }], params: [{ name: 'method', label: 'Interpolation Method', type: 'select', default: 'linear', options: ['linear', 'nearest'] }, { name: 'num_points', label: 'Number of Points', type: 'number', default: 50 }] };

const remezFilter: NodeTypeDefinition = { id: 'scipy/remez_filter', name: 'Remez Filter Design', category: 'scipy.signal', inputs: [], outputs: [{ name: 'coefficients', type: 'matrix-data', label: 'Filter Coefficients' }], params: [{ name: 'numtaps', label: 'Number of Taps', type: 'number', default: 51 }, { name: 'bands_json', label: 'Frequency Bands (JSON)', type: 'text', default: '[0, 0.5, 1]' }, { name: 'desired_json', label: 'Desired Response (JSON)', type: 'text', default: '[1, 0]' }, { name: 'fs', label: 'Sampling Frequency', type: 'number', default: 1.0 }] };

const resamplePolySigal: NodeTypeDefinition = { id: 'scipy/resample_poly_signal', name: 'Resample Polyphase', category: 'scipy.signal', inputs: [{ name: 'data', type: 'any', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Resampled Signal' }], params: [{ name: 'up', label: 'Upsample Factor', type: 'number', default: 1 }, { name: 'down', label: 'Downsample Factor', type: 'number', default: 2 }] };

const resampleSignal: NodeTypeDefinition = { id: 'scipy/resample_signal', name: 'Resample Signal', category: 'scipy.signal', inputs: [{ name: 'data', type: 'any', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Resampled Signal' }, { name: 'resampled_x', type: 'matrix-data', label: 'Resampled X-axis' }], params: [{ name: 'num', label: 'Number of Samples', type: 'number', default: 100 }] };

const rfft: NodeTypeDefinition = { id: 'scipy/rfft', name: 'Real FFT', category: 'scipy.fft', inputs: [{ name: 'data', type: 'any', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'FFT Magnitude' }, { name: 'result_imag', type: 'matrix-data', label: 'FFT Phase' }], params: [] };

const rfft2: NodeTypeDefinition = { id: 'scipy/rfft2', name: 'Real 2D FFT', category: 'scipy.fft', inputs: [{ name: 'data', type: 'any', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'FFT Magnitude' }, { name: 'result_imag', type: 'matrix-data', label: 'FFT Phase' }], params: [] };

const rfftfreq: NodeTypeDefinition = { id: 'scipy/rfftfreq', name: 'Real FFT Frequency', category: 'scipy.fft', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Frequency Array' }], params: [{ name: 'n', label: 'Window Length', type: 'number', default: 1 }, { name: 'd', label: 'Sample Spacing', type: 'number', default: 1.0 }] };

const rfftn: NodeTypeDefinition = { id: 'scipy/rfftn', name: 'Real N-D FFT', category: 'scipy.fft', inputs: [{ name: 'data', type: 'any', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'FFT Magnitude' }, { name: 'result_imag', type: 'matrix-data', label: 'FFT Phase' }], params: [] };

const romb: NodeTypeDefinition = { id: 'scipy/romb', name: 'Integrate Romberg', category: 'scipy.integrate', inputs: [{ name: 'data', type: 'any', label: 'Y Values', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Integral Value' }], params: [{ name: 'dx', label: 'Sample Spacing', type: 'number', default: 1.0 }] };

const root: NodeTypeDefinition = { id: 'scipy/root', name: 'Find Root', category: 'scipy.optimize', inputs: [], outputs: [{ name: 'result', type: 'optimization-result', label: 'Root Result' }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'hybr', options: ['hybr', 'lm', 'broyden1', 'broyden2', 'anderson', 'linearmixing', 'diagbroyden', 'excitingmixing', 'krylov', 'df-sane'] }, { name: 'expression', label: 'Expression', type: 'text', default: 'x**2 - 4' }, { name: 'x0', label: 'Initial Guess', type: 'number', default: 1.0 }] };

export function registerScipyBatchAq() {
  registerNodeType(qrMultiply);
  registerNodeType(qrUpdate);
  registerNodeType(quad);
  registerNodeType(quadVec);
  registerNodeType(quadraticAssignment);
  registerNodeType(quantileTest);
  registerNodeType(randomCorrelation);
  registerNodeType(randomTable);
  registerNodeType(rankdata);
  registerNodeType(ranksums);
  registerNodeType(regularGridInterpolator);
  registerNodeType(remezFilter);
  registerNodeType(resamplePolySigal);
  registerNodeType(resampleSignal);
  registerNodeType(rfft);
  registerNodeType(rfft2);
  registerNodeType(rfftfreq);
  registerNodeType(rfftn);
  registerNodeType(romb);
  registerNodeType(root);
}
