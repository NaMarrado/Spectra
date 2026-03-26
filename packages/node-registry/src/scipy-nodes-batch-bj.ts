import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialLaguerrePoly: NodeTypeDefinition = { id: 'scipy.laguerre-poly', name: 'Laguerre Polynomial', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_laguerre_poly', tags: ['mathematics'] }

const specialLambertw: NodeTypeDefinition = { id: 'scipy.lambertw', name: 'Lambert W', category: 'special-functions', icon: 'W', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'text', default: '1+0j' }], python_handler: 'special_lambertw', tags: ['mathematics'] }

const specialLegendreP: NodeTypeDefinition = { id: 'scipy.legendre-p', name: 'Legendre P', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'z', label: 'z', type: 'number', default: 0 }], python_handler: 'special_legendre_p', tags: ['mathematics'] }

const specialLegendrePAll: NodeTypeDefinition = { id: 'scipy.legendre-p-all', name: 'Legendre P All', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'z', label: 'z', type: 'number', default: 0 }], python_handler: 'special_legendre_p_all', tags: ['mathematics'] }

const specialLegendrePoly: NodeTypeDefinition = { id: 'scipy.legendre-poly', name: 'Legendre Polynomial', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_legendre_poly', tags: ['mathematics'] }

const specialLmbda: NodeTypeDefinition = { id: 'scipy.lmbda', name: 'Lambda Function', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'Order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_lmbda', tags: ['mathematics'] }

const specialLogExpit: NodeTypeDefinition = { id: 'scipy.log-expit', name: 'Log Expit', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_log_expit', tags: ['mathematics'] }

const specialLogNdtr: NodeTypeDefinition = { id: 'scipy.log-ndtr', name: 'Log NDTR', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_log_ndtr', tags: ['mathematics'] }

const specialLogSoftmax: NodeTypeDefinition = { id: 'scipy.log-softmax', name: 'Log Softmax', category: 'special-functions', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'special_log_softmax', tags: ['mathematics'] }

const specialLogWrightBessel: NodeTypeDefinition = { id: 'scipy.log-wright-bessel', name: 'Log Wright Bessel', category: 'special-functions', icon: 'W', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_log_wright_bessel', tags: ['mathematics'] }

const specialLog1p: NodeTypeDefinition = { id: 'scipy.log1p', name: 'Log(1+x)', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_log1p_special', tags: ['mathematics'] }

const specialLoggamma: NodeTypeDefinition = { id: 'scipy.loggamma', name: 'Log Gamma (complex)', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'text', default: '1+0j' }], python_handler: 'special_loggamma', tags: ['mathematics'] }

const specialLogit: NodeTypeDefinition = { id: 'scipy.logit', name: 'Logit', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.5 }], python_handler: 'special_logit', tags: ['mathematics'] }

const specialLogsumexp: NodeTypeDefinition = { id: 'scipy.logsumexp', name: 'Log Sum Exp', category: 'special-functions', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [], python_handler: 'special_logsumexp', tags: ['mathematics'] }

const specialLpmv: NodeTypeDefinition = { id: 'scipy.lpmv', name: 'Assoc. Legendre Pmv', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'v', label: 'v', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_lpmv', tags: ['mathematics'] }

const specialLqmn: NodeTypeDefinition = { id: 'scipy.lqmn', name: 'Assoc. Legendre Qmn', category: 'special-functions', icon: 'Q', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'z', label: 'z', type: 'number', default: 0 }], python_handler: 'special_lqmn', tags: ['mathematics'] }

const specialLqn: NodeTypeDefinition = { id: 'scipy.lqn', name: 'Legendre Qn', category: 'special-functions', icon: 'Q', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'z', label: 'z', type: 'number', default: 0 }], python_handler: 'special_lqn', tags: ['mathematics'] }

const specialMathieuA: NodeTypeDefinition = { id: 'scipy.mathieu-a', name: 'Mathieu A', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }], python_handler: 'special_mathieu_a', tags: ['mathematics'] }

const specialMathieuB: NodeTypeDefinition = { id: 'scipy.mathieu-b', name: 'Mathieu B', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }], python_handler: 'special_mathieu_b', tags: ['mathematics'] }

const specialMathieuCem: NodeTypeDefinition = { id: 'scipy.mathieu-cem', name: 'Mathieu CEM', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_mathieu_cem', tags: ['mathematics'] }

export function registerScipyBatchBj() {
  registerNodeType(specialLaguerrePoly)
  registerNodeType(specialLambertw)
  registerNodeType(specialLegendreP)
  registerNodeType(specialLegendrePAll)
  registerNodeType(specialLegendrePoly)
  registerNodeType(specialLmbda)
  registerNodeType(specialLogExpit)
  registerNodeType(specialLogNdtr)
  registerNodeType(specialLogSoftmax)
  registerNodeType(specialLogWrightBessel)
  registerNodeType(specialLog1p)
  registerNodeType(specialLoggamma)
  registerNodeType(specialLogit)
  registerNodeType(specialLogsumexp)
  registerNodeType(specialLpmv)
  registerNodeType(specialLqmn)
  registerNodeType(specialLqn)
  registerNodeType(specialMathieuA)
  registerNodeType(specialMathieuB)
  registerNodeType(specialMathieuCem)
}
