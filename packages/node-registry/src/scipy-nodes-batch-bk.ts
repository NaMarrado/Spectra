import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialMathieuEvenCoef: NodeTypeDefinition = { id: 'scipy.mathieu-even-coef', name: 'Mathieu Even Coefficients', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }], python_handler: 'special_mathieu_even_coef', tags: ['mathematics'] }

const specialMathieuModcem1: NodeTypeDefinition = { id: 'scipy.mathieu-modcem1', name: 'Mathieu Modified CEM1', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_mathieu_modcem1', tags: ['mathematics'] }

const specialMathieuModcem2: NodeTypeDefinition = { id: 'scipy.mathieu-modcem2', name: 'Mathieu Modified CEM2', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_mathieu_modcem2', tags: ['mathematics'] }

const specialMathieuModsem1: NodeTypeDefinition = { id: 'scipy.mathieu-modsem1', name: 'Mathieu Modified SEM1', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_mathieu_modsem1', tags: ['mathematics'] }

const specialMathieuModsem2: NodeTypeDefinition = { id: 'scipy.mathieu-modsem2', name: 'Mathieu Modified SEM2', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_mathieu_modsem2', tags: ['mathematics'] }

const specialMathieuOddCoef: NodeTypeDefinition = { id: 'scipy.mathieu-odd-coef', name: 'Mathieu Odd Coefficients', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }], python_handler: 'special_mathieu_odd_coef', tags: ['mathematics'] }

const specialMathieuSem: NodeTypeDefinition = { id: 'scipy.mathieu-sem', name: 'Mathieu SEM', category: 'special-functions', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_mathieu_sem', tags: ['mathematics'] }

const specialModfresnelm: NodeTypeDefinition = { id: 'scipy.modfresnelm', name: 'Modified Fresnel-', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_modfresnelm', tags: ['mathematics'] }

const specialModfresnelp: NodeTypeDefinition = { id: 'scipy.modfresnelp', name: 'Modified Fresnel+', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_modfresnelp', tags: ['mathematics'] }

const specialModstruve: NodeTypeDefinition = { id: 'scipy.modstruve', name: 'Modified Struve', category: 'special-functions', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'v', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_modstruve', tags: ['mathematics'] }

const specialMultigammaln: NodeTypeDefinition = { id: 'scipy.multigammaln', name: 'Multivariate Log Gamma', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'd', label: 'd', type: 'number', default: 2 }], python_handler: 'special_multigammaln', tags: ['mathematics'] }

const specialNbdtr: NodeTypeDefinition = { id: 'scipy.nbdtr', name: 'Neg. Binomial CDF', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_nbdtr', tags: ['mathematics'] }

const specialNbdtrc: NodeTypeDefinition = { id: 'scipy.nbdtrc', name: 'Neg. Binomial Survival', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_nbdtrc', tags: ['mathematics'] }

const specialNbdtri: NodeTypeDefinition = { id: 'scipy.nbdtri', name: 'Neg. Binomial Inv CDF', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_nbdtri', tags: ['mathematics'] }

const specialNbdtrik: NodeTypeDefinition = { id: 'scipy.nbdtrik', name: 'Neg. Binomial Inv k', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'y', label: 'y', type: 'number', default: 0.5 }, { name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_nbdtrik', tags: ['mathematics'] }

const specialNbdtrin: NodeTypeDefinition = { id: 'scipy.nbdtrin', name: 'Neg. Binomial Inv n', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'y', label: 'y', type: 'number', default: 0.5 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_nbdtrin', tags: ['mathematics'] }

const specialNcfdtr: NodeTypeDefinition = { id: 'scipy.ncfdtr', name: 'NC F-Distribution CDF', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'dfn', label: 'dfn', type: 'number', default: 5 }, { name: 'dfd', label: 'dfd', type: 'number', default: 10 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }, { name: 'f', label: 'f', type: 'number', default: 2 }], python_handler: 'special_ncfdtr', tags: ['mathematics'] }

const specialNcfdtri: NodeTypeDefinition = { id: 'scipy.ncfdtri', name: 'NC F-Distribution Inv', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'dfn', label: 'dfn', type: 'number', default: 5 }, { name: 'dfd', label: 'dfd', type: 'number', default: 10 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_ncfdtri', tags: ['mathematics'] }

const specialNcfdtridfd: NodeTypeDefinition = { id: 'scipy.ncfdtridfd', name: 'NC F Inv dfd', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'dfn', label: 'dfn', type: 'number', default: 5 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }, { name: 'f', label: 'f', type: 'number', default: 2 }], python_handler: 'special_ncfdtridfd', tags: ['mathematics'] }

const specialNcfdtridfn: NodeTypeDefinition = { id: 'scipy.ncfdtridfn', name: 'NC F Inv dfn', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'dfd', label: 'dfd', type: 'number', default: 10 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }, { name: 'f', label: 'f', type: 'number', default: 2 }], python_handler: 'special_ncfdtridfn', tags: ['mathematics'] }

export function registerScipyBatchBk() {
  registerNodeType(specialMathieuEvenCoef)
  registerNodeType(specialMathieuModcem1)
  registerNodeType(specialMathieuModcem2)
  registerNodeType(specialMathieuModsem1)
  registerNodeType(specialMathieuModsem2)
  registerNodeType(specialMathieuOddCoef)
  registerNodeType(specialMathieuSem)
  registerNodeType(specialModfresnelm)
  registerNodeType(specialModfresnelp)
  registerNodeType(specialModstruve)
  registerNodeType(specialMultigammaln)
  registerNodeType(specialNbdtr)
  registerNodeType(specialNbdtrc)
  registerNodeType(specialNbdtri)
  registerNodeType(specialNbdtrik)
  registerNodeType(specialNbdtrin)
  registerNodeType(specialNcfdtr)
  registerNodeType(specialNcfdtri)
  registerNodeType(specialNcfdtridfd)
  registerNodeType(specialNcfdtridfn)
}
