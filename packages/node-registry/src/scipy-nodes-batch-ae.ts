import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const eigvalsBandedNode: NodeTypeDefinition = { id: 'scipy.eigvals-banded', name: 'Eigenvalues Banded', category: 'linear-algebra', icon: 'λ', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues', required: false }], params: [{ name: 'lower', label: 'Lower', type: 'select', default: 'false' }], python_handler: 'eigvals_banded', tags: ['scipy', 'numpy'] }

const eigvalshTridiagonalNode: NodeTypeDefinition = { id: 'scipy.eigvalsh-tridiagonal', name: 'Eigenvalues Tridiagonal', category: 'linear-algebra', icon: 'λ', inputs: [{ name: 'diagonal', type: 'matrix-data', label: 'Diagonal', required: true }, { name: 'off_diagonal', type: 'matrix-data', label: 'Off-Diagonal', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues', required: false }], params: [], python_handler: 'eigvalsh_tridiagonal', tags: ['scipy', 'numpy'] }

const ellipFilterNode: NodeTypeDefinition = { id: 'scipy.ellip-filter', name: 'Elliptic Filter', category: 'signal-processing', icon: '∿', inputs: [{ name: 'data', type: 'xy-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Filtered', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 4 }, { name: 'rp', label: 'Rp (dB)', type: 'number', default: 1 }, { name: 'rs', label: 'Rs (dB)', type: 'number', default: 40 }, { name: 'cutoff', label: 'Cutoff', type: 'number', default: 0.1 }, { name: 'btype', label: 'Type', type: 'select', default: 'low' }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }], python_handler: 'ellip_filter', tags: ['scipy', 'numpy'] }

const energyDistanceNode: NodeTypeDefinition = { id: 'scipy.energy-distance', name: 'Energy Distance', category: 'statistics', icon: 'D', inputs: [{ name: 'u', type: 'xy-data', label: 'Sample U', required: true }, { name: 'v', type: 'xy-data', label: 'Sample V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'energy_distance', tags: ['scipy'] }

const entropyNode: NodeTypeDefinition = { id: 'scipy.entropy', name: 'Entropy', category: 'statistics', icon: 'H', inputs: [{ name: 'pk', type: 'xy-data', label: 'Probabilities', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Entropy', required: false }], params: [{ name: 'base', label: 'Base', type: 'select', default: 'e' }], python_handler: 'entropy', tags: ['scipy'] }

const envelopeSignalNode: NodeTypeDefinition = { id: 'scipy.envelope-signal', name: 'Signal Envelope', category: 'signal-processing', icon: '≈', inputs: [{ name: 'data', type: 'xy-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Envelope', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'hilbert' }, { name: 'window_length', label: 'Window Length', type: 'number', default: 50 }], python_handler: 'envelope_signal', tags: ['scipy', 'numpy'] }

const eppsSingletonNode: NodeTypeDefinition = { id: 'scipy.epps-singleton-2samp', name: 'Epps-Singleton Test', category: 'statistics', icon: 't', inputs: [{ name: 'x', type: 'xy-data', label: 'Sample X', required: true }, { name: 'y', type: 'xy-data', label: 'Sample Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'epps_singleton', tags: ['scipy'] }

const erfNode: NodeTypeDefinition = { id: 'scipy.erf', name: 'Error Function', category: 'special-functions', icon: 'Φ', inputs: [{ name: 'data', type: 'xy-data', label: 'Values', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Result', required: false }], params: [{ name: 'function', label: 'Function', type: 'select', default: 'erf' }], python_handler: 'erf', tags: ['scipy'] }

const expectileNode: NodeTypeDefinition = { id: 'scipy.expectile', name: 'Expectile', category: 'statistics', icon: 'q', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Expectile', required: false }], params: [{ name: 'alpha', label: 'Alpha', type: 'number', default: 0.5 }], python_handler: 'expectile', tags: ['scipy'] }

const expmNode: NodeTypeDefinition = { id: 'scipy.expm', name: 'Matrix Exponential', category: 'linear-algebra', icon: 'e^', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'expm', tags: ['scipy', 'numpy'] }

const expmCondNode: NodeTypeDefinition = { id: 'scipy.expm-cond', name: 'Matrix Exp Condition Number', category: 'linear-algebra', icon: 'κ', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Condition', required: false }], params: [], python_handler: 'expm_cond', tags: ['scipy', 'numpy'] }

const expmFrechetNode: NodeTypeDefinition = { id: 'scipy.expm-frechet', name: 'Expm Frechet', category: 'linear-algebra', icon: 'F', inputs: [{ name: 'A', type: 'matrix-data', label: 'Matrix A', required: true }, { name: 'E', type: 'matrix-data', label: 'Matrix E', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'expm_frechet', tags: ['scipy', 'numpy'] }

const fOnewayNode: NodeTypeDefinition = { id: 'scipy.f-oneway', name: 'One-Way ANOVA', category: 'statistics', icon: 'F', inputs: [{ name: 'group1', type: 'xy-data', label: 'Group 1', required: true }, { name: 'group2', type: 'xy-data', label: 'Group 2', required: true }, { name: 'group3', type: 'xy-data', label: 'Group 3', required: false }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'f_oneway', tags: ['scipy'] }

const falseDiscoveryControlNode: NodeTypeDefinition = { id: 'scipy.false-discovery-control', name: 'False Discovery Control', category: 'statistics', icon: 'q', inputs: [{ name: 'pvalues', type: 'xy-data', label: 'P-values', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Adjusted', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'bh' }], python_handler: 'false_discovery_control', tags: ['scipy'] }

const scipyFftNode: NodeTypeDefinition = { id: 'scipy.fft', name: 'FFT', category: 'transforms', icon: '∿', inputs: [{ name: 'data', type: 'xy-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Spectrum', required: false }], params: [], python_handler: 'fft', tags: ['scipy', 'numpy'] }

const scipyFft2Node: NodeTypeDefinition = { id: 'scipy.fft2', name: 'FFT 2D', category: 'transforms', icon: '∿', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Spectrum', required: false }], params: [], python_handler: 'fft2', tags: ['scipy', 'numpy'] }

const fftconvolveSignalNode: NodeTypeDefinition = { id: 'scipy.fftconvolve', name: 'FFT Convolve', category: 'signal-processing', icon: '*', inputs: [{ name: 'in1', type: 'xy-data', label: 'Signal 1', required: true }, { name: 'in2', type: 'xy-data', label: 'Signal 2', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Convolved', required: false }], params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'full' }], python_handler: 'fftconvolve_signal', tags: ['scipy', 'numpy'] }

const scipyFftfreqNode: NodeTypeDefinition = { id: 'scipy.fftfreq', name: 'FFT Frequencies', category: 'transforms', icon: 'ω', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Frequencies', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 1 }, { name: 'd', label: 'Spacing', type: 'number', default: 1.0 }], python_handler: 'fftfreq', tags: ['scipy', 'numpy'] }

const scipyFftnNode: NodeTypeDefinition = { id: 'scipy.fftn', name: 'FFT N-D', category: 'transforms', icon: '∿', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Spectrum', required: false }], params: [], python_handler: 'fftn', tags: ['scipy', 'numpy'] }

const scipyFftshiftNode: NodeTypeDefinition = { id: 'scipy.fftshift', name: 'FFT Shift', category: 'transforms', icon: '⊗', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Shifted', required: false }], params: [], python_handler: 'fftshift', tags: ['scipy', 'numpy'] }

export function registerScipyBatchAe() {
  registerNodeType(eigvalsBandedNode)
  registerNodeType(eigvalshTridiagonalNode)
  registerNodeType(ellipFilterNode)
  registerNodeType(energyDistanceNode)
  registerNodeType(entropyNode)
  registerNodeType(envelopeSignalNode)
  registerNodeType(eppsSingletonNode)
  registerNodeType(erfNode)
  registerNodeType(expectileNode)
  registerNodeType(expmNode)
  registerNodeType(expmCondNode)
  registerNodeType(expmFrechetNode)
  registerNodeType(fOnewayNode)
  registerNodeType(falseDiscoveryControlNode)
  registerNodeType(scipyFftNode)
  registerNodeType(scipyFft2Node)
  registerNodeType(fftconvolveSignalNode)
  registerNodeType(scipyFftfreqNode)
  registerNodeType(scipyFftnNode)
  registerNodeType(scipyFftshiftNode)
}
