import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialXlogy: NodeTypeDefinition = { id: 'scipy.xlogy', name: 'x*log(y)', category: 'special-functions', icon: 'x', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }, { name: 'y', label: 'y', type: 'number', default: 1 }], python_handler: 'special_xlogy', tags: ['mathematics'] }

const specialY0: NodeTypeDefinition = { id: 'scipy.y0', name: 'Bessel Y0', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_y0', tags: ['mathematics'] }

const specialY0Zeros: NodeTypeDefinition = { id: 'scipy.y0-zeros', name: 'Bessel Y0 Zeros', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_y0_zeros', tags: ['mathematics'] }

const specialY1: NodeTypeDefinition = { id: 'scipy.y1', name: 'Bessel Y1', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_y1', tags: ['mathematics'] }

const specialY1Zeros: NodeTypeDefinition = { id: 'scipy.y1-zeros', name: 'Bessel Y1 Zeros', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_y1_zeros', tags: ['mathematics'] }

const specialY1pZeros: NodeTypeDefinition = { id: 'scipy.y1p-zeros', name: 'Bessel Y1p Zeros', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_y1p_zeros', tags: ['mathematics'] }

const specialYn: NodeTypeDefinition = { id: 'scipy.yn', name: 'Bessel Yn', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_yn', tags: ['mathematics'] }

const specialYnZeros: NodeTypeDefinition = { id: 'scipy.yn-zeros', name: 'Bessel Yn Zeros', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_yn_zeros', tags: ['mathematics'] }

const specialYnpZeros: NodeTypeDefinition = { id: 'scipy.ynp-zeros', name: 'Bessel Ynp Zeros', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_ynp_zeros', tags: ['mathematics'] }

const specialYv: NodeTypeDefinition = { id: 'scipy.yv', name: 'Bessel Yv', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'Order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_yv', tags: ['mathematics'] }

const specialYve: NodeTypeDefinition = { id: 'scipy.yve', name: 'Bessel Yve (scaled)', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'Order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_yve', tags: ['mathematics'] }

const specialYvp: NodeTypeDefinition = { id: 'scipy.yvp', name: 'Bessel Yv Derivative', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'Order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }, { name: 'n', label: 'Deriv', type: 'number', default: 1 }], python_handler: 'special_yvp', tags: ['mathematics'] }

const specialZeta: NodeTypeDefinition = { id: 'scipy.zeta', name: 'Riemann Zeta', category: 'special-functions', icon: 'Z', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 2 }, { name: 'q', label: 'q', type: 'number', default: 1 }], python_handler: 'special_zeta', tags: ['mathematics'] }

const specialZetac: NodeTypeDefinition = { id: 'scipy.zetac', name: 'Riemann Zeta - 1', category: 'special-functions', icon: 'Z', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 2 }], python_handler: 'special_zetac', tags: ['mathematics'] }

const spectrogramNode: NodeTypeDefinition = { id: 'scipy.spectrogram', name: 'Spectrogram', category: 'signal-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'spectrogram-data', label: 'Spectrogram', required: false }], params: [{ name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }, { name: 'nperseg', label: 'Segment', type: 'number', default: 256 }, { name: 'window', label: 'Window', type: 'select', default: 'hann', options: [{ label: 'Hann', value: 'hann' }, { label: 'Hamming', value: 'hamming' }, { label: 'Blackman', value: 'blackman' }] }], python_handler: 'spectrogram_compute', tags: ['mathematics'] }

const sqrtmNode: NodeTypeDefinition = { id: 'scipy.sqrtm', name: 'Matrix Square Root', category: 'linear-algebra', icon: '√', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'matrix_sqrt', tags: ['mathematics', 'quantum'] }

const squareSignalNode: NodeTypeDefinition = { id: 'scipy.square-signal', name: 'Square Wave', category: 'signal-processing', icon: '□', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Signal', required: false }], params: [{ name: 'freq', label: 'Frequency', type: 'number', default: 1 }, { name: 'duration', label: 'Duration', type: 'number', default: 1 }, { name: 'num_points', label: 'Points', type: 'number', default: 1000 }, { name: 'duty', label: 'Duty', type: 'number', default: 0.5 }], python_handler: 'square_signal', tags: ['mathematics'] }

const stepResponseNode: NodeTypeDefinition = { id: 'scipy.step-response', name: 'Step Response', category: 'signal-processing', icon: 'S', inputs: [{ name: 'system_num', type: 'matrix-data', label: 'Numerator', required: true }, { name: 'system_den', type: 'matrix-data', label: 'Denominator', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Response', required: false }], params: [{ name: 't_end', label: 'End Time', type: 'number', default: 1 }, { name: 'num_points', label: 'Points', type: 'number', default: 200 }], python_handler: 'step_response', tags: ['mathematics'] }

const stftSignalNode: NodeTypeDefinition = { id: 'scipy.stft-signal', name: 'Short-Time FFT', category: 'signal-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'spectrogram-data', label: 'STFT', required: false }], params: [{ name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }, { name: 'nperseg', label: 'Segment', type: 'number', default: 256 }, { name: 'window', label: 'Window', type: 'select', default: 'hann', options: [{ label: 'Hann', value: 'hann' }, { label: 'Hamming', value: 'hamming' }, { label: 'Blackman', value: 'blackman' }] }], python_handler: 'stft_signal', tags: ['mathematics'] }

const subspaceAnglesNode: NodeTypeDefinition = { id: 'scipy.subspace-angles', name: 'Subspace Angles', category: 'linear-algebra', icon: 'A', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Angles', required: false }], params: [], python_handler: 'subspace_angles', tags: ['mathematics'] }

export function registerScipyBatchBp() {
  registerNodeType(specialXlogy)
  registerNodeType(specialY0)
  registerNodeType(specialY0Zeros)
  registerNodeType(specialY1)
  registerNodeType(specialY1Zeros)
  registerNodeType(specialY1pZeros)
  registerNodeType(specialYn)
  registerNodeType(specialYnZeros)
  registerNodeType(specialYnpZeros)
  registerNodeType(specialYv)
  registerNodeType(specialYve)
  registerNodeType(specialYvp)
  registerNodeType(specialZeta)
  registerNodeType(specialZetac)
  registerNodeType(spectrogramNode)
  registerNodeType(sqrtmNode)
  registerNodeType(squareSignalNode)
  registerNodeType(stepResponseNode)
  registerNodeType(stftSignalNode)
  registerNodeType(subspaceAnglesNode)
}
