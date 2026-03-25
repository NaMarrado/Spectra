import { NodeTypeDefinition, registerNodeType } from '@spectra/graph-engine';

export const xlogyNode: NodeTypeDefinition = { id: 'scipy/special/xlogy', label: 'Xlogy', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number' }], params: [{ id: 'x', label: 'X', type: 'number', default: 1.0, required: true }, { id: 'y', label: 'Y', type: 'number', default: 1.0, required: true }] };

export const y0Node: NodeTypeDefinition = { id: 'scipy/special/y0', label: 'Bessel Y0', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number' }], params: [{ id: 'x', label: 'X', type: 'number', default: 1.0, required: true }] };

export const y0ZerosNode: NodeTypeDefinition = { id: 'scipy/special/y0_zeros', label: 'Y0 Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Zeros', type: 'xy-data' }], params: [{ id: 'nt', label: 'Count', type: 'number', default: 10, required: true }] };

export const y1Node: NodeTypeDefinition = { id: 'scipy/special/y1', label: 'Bessel Y1', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number' }], params: [{ id: 'x', label: 'X', type: 'number', default: 1.0, required: true }] };

export const y1ZerosNode: NodeTypeDefinition = { id: 'scipy/special/y1_zeros', label: 'Y1 Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Zeros', type: 'xy-data' }], params: [{ id: 'nt', label: 'Count', type: 'number', default: 10, required: true }] };

export const y1pZerosNode: NodeTypeDefinition = { id: 'scipy/special/y1p_zeros', label: "Y1' Zeros", category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Zeros', type: 'xy-data' }], params: [{ id: 'nt', label: 'Count', type: 'number', default: 10, required: true }] };

export const ynNode: NodeTypeDefinition = { id: 'scipy/special/yn', label: 'Bessel Yn', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number' }], params: [{ id: 'n', label: 'Order', type: 'number', default: 0, required: true }, { id: 'x', label: 'X', type: 'number', default: 1.0, required: true }] };

export const ynZerosNode: NodeTypeDefinition = { id: 'scipy/special/yn_zeros', label: 'Yn Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Zeros', type: 'xy-data' }], params: [{ id: 'n', label: 'Order', type: 'number', default: 0, required: true }, { id: 'nt', label: 'Count', type: 'number', default: 10, required: true }] };

export const ynpZerosNode: NodeTypeDefinition = { id: 'scipy/special/ynp_zeros', label: "Yn' Zeros", category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Zeros', type: 'xy-data' }], params: [{ id: 'n', label: 'Order', type: 'number', default: 0, required: true }, { id: 'nt', label: 'Count', type: 'number', default: 10, required: true }] };

export const yvNode: NodeTypeDefinition = { id: 'scipy/special/yv', label: 'Bessel Yv', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number' }], params: [{ id: 'order', label: 'Order', type: 'number', default: 0, required: true }, { id: 'x', label: 'X', type: 'number', default: 1.0, required: true }] };

export const yveNode: NodeTypeDefinition = { id: 'scipy/special/yve', label: 'Bessel Yve', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number' }], params: [{ id: 'order', label: 'Order', type: 'number', default: 0, required: true }, { id: 'x', label: 'X', type: 'number', default: 1.0, required: true }] };

export const yvpNode: NodeTypeDefinition = { id: 'scipy/special/yvp', label: "Yv'", category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number' }], params: [{ id: 'order', label: 'Order', type: 'number', default: 0, required: true }, { id: 'x', label: 'X', type: 'number', default: 1.0, required: true }, { id: 'n', label: 'Derivative Order', type: 'number', default: 1, required: true }] };

export const zetaNode: NodeTypeDefinition = { id: 'scipy/special/zeta', label: 'Riemann Zeta', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number' }], params: [{ id: 'x', label: 'X', type: 'number', default: 2.0, required: true }, { id: 'q', label: 'Q', type: 'number', default: 1.0, required: true }] };

export const zetacNode: NodeTypeDefinition = { id: 'scipy/special/zetac', label: 'Riemann Zetac', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number' }], params: [{ id: 'x', label: 'X', type: 'number', default: 2.0, required: true }] };

export const spectrogramNode: NodeTypeDefinition = { id: 'scipy/signal/spectrogram', label: 'Spectrogram', category: 'analysis', tags: ['scipy', 'numpy'], inputs: [{ id: 'data', label: 'Signal', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'Spectrogram', type: 'spectrogram-data' }], params: [{ id: 'fs', label: 'Sampling Freq', type: 'number', default: 1.0, required: true }, { id: 'nperseg', label: 'Segment Length', type: 'number', default: 256, required: true }, { id: 'window', label: 'Window', type: 'select', options: ['hann', 'hamming', 'blackman', 'bartlett'], default: 'hann', required: true }] };

export const sqrtmNode: NodeTypeDefinition = { id: 'scipy/linalg/sqrtm', label: 'Matrix Square Root', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ id: 'matrix', label: 'Matrix', type: 'matrix-data', required: true }], outputs: [{ id: 'result', label: 'Result', type: 'matrix-data' }], params: [] };

export const squareSignalNode: NodeTypeDefinition = { id: 'scipy/signal/square', label: 'Square Wave', category: 'analysis', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Signal', type: 'xy-data' }], params: [{ id: 'freq', label: 'Frequency', type: 'number', default: 1, required: true }, { id: 'duration', label: 'Duration', type: 'number', default: 1, required: true }, { id: 'num_points', label: 'Points', type: 'number', default: 1000, required: true }, { id: 'duty', label: 'Duty Cycle', type: 'number', default: 0.5, required: true }] };

export const stepResponseNode: NodeTypeDefinition = { id: 'scipy/signal/step', label: 'Step Response', category: 'analysis', tags: ['scipy', 'numpy'], inputs: [{ id: 'system_num', label: 'Numerator', type: 'xy-data', required: true }, { id: 'system_den', label: 'Denominator', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'Response', type: 'xy-data' }], params: [{ id: 't_end', label: 'Time End', type: 'number', default: 1, required: true }, { id: 'num_points', label: 'Points', type: 'number', default: 200, required: true }] };

export const stftSignalNode: NodeTypeDefinition = { id: 'scipy/signal/stft', label: 'STFT', category: 'analysis', tags: ['scipy', 'numpy'], inputs: [{ id: 'data', label: 'Signal', type: 'xy-data', required: true }], outputs: [{ id: 'result', label: 'STFT', type: 'spectrogram-data' }], params: [{ id: 'fs', label: 'Sampling Freq', type: 'number', default: 1.0, required: true }, { id: 'nperseg', label: 'Segment Length', type: 'number', default: 256, required: true }, { id: 'window', label: 'Window', type: 'select', options: ['hann', 'hamming', 'blackman', 'bartlett'], default: 'hann', required: true }] };

export const subspaceAnglesNode: NodeTypeDefinition = { id: 'scipy/linalg/subspace_angles', label: 'Subspace Angles', category: 'solvers', tags: ['scipy', 'numpy'], inputs: [{ id: 'A', label: 'Matrix A', type: 'matrix-data', required: true }, { id: 'B', label: 'Matrix B', type: 'matrix-data', required: true }], outputs: [{ id: 'result', label: 'Angles', type: 'xy-data' }], params: [] };

export function registerScipyBatchBp() {
  registerNodeType(xlogyNode);
  registerNodeType(y0Node);
  registerNodeType(y0ZerosNode);
  registerNodeType(y1Node);
  registerNodeType(y1ZerosNode);
  registerNodeType(y1pZerosNode);
  registerNodeType(ynNode);
  registerNodeType(ynZerosNode);
  registerNodeType(ynpZerosNode);
  registerNodeType(yvNode);
  registerNodeType(yveNode);
  registerNodeType(yvpNode);
  registerNodeType(zetaNode);
  registerNodeType(zetacNode);
  registerNodeType(spectrogramNode);
  registerNodeType(sqrtmNode);
  registerNodeType(squareSignalNode);
  registerNodeType(stepResponseNode);
  registerNodeType(stftSignalNode);
  registerNodeType(subspaceAnglesNode);
}
