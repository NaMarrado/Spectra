import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialProRad2: NodeTypeDefinition = { id: 'scipy.pro-rad2', name: 'Prolate Radial 2', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_pro_rad2', tags: ['mathematics'] }

const specialProRad2Cv: NodeTypeDefinition = { id: 'scipy.pro-rad2-cv', name: 'Prolate Radial 2 CV', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'cv', label: 'cv', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_pro_rad2_cv', tags: ['mathematics'] }

const specialPseudoHuber: NodeTypeDefinition = { id: 'scipy.pseudo-huber', name: 'Pseudo Huber Loss', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'delta', label: 'Delta', type: 'number', default: 1 }, { name: 'r', label: 'r', type: 'number', default: 0 }], python_handler: 'special_pseudo_huber', tags: ['mathematics'] }

const specialRadian: NodeTypeDefinition = { id: 'scipy.radian', name: 'Degrees to Radians', category: 'special-functions', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Radians', required: false }], params: [{ name: 'd', label: 'Degrees', type: 'number', default: 0 }, { name: 'm', label: 'Minutes', type: 'number', default: 0 }, { name: 's', label: 'Seconds', type: 'number', default: 0 }], python_handler: 'special_radian', tags: ['mathematics'] }

const specialRelEntr: NodeTypeDefinition = { id: 'scipy.rel-entr', name: 'Relative Entropy', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.5 }, { name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_rel_entr', tags: ['mathematics'] }

const specialRgamma: NodeTypeDefinition = { id: 'scipy.rgamma', name: 'Reciprocal Gamma', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_rgamma', tags: ['mathematics'] }

const specialRiccatiJn: NodeTypeDefinition = { id: 'scipy.riccati-jn', name: 'Riccati-Bessel Jn', category: 'special-functions', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_riccati_jn', tags: ['mathematics'] }

const specialRiccatiYn: NodeTypeDefinition = { id: 'scipy.riccati-yn', name: 'Riccati-Bessel Yn', category: 'special-functions', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_riccati_yn', tags: ['mathematics'] }

const specialRound: NodeTypeDefinition = { id: 'scipy.round-special', name: 'Round', category: 'special-functions', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1.5 }], python_handler: 'special_round_special', tags: ['mathematics'] }

const specialShChebytPoly: NodeTypeDefinition = { id: 'scipy.sh-chebyt-poly', name: 'Shifted Chebyshev T Poly', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_sh_chebyt_poly', tags: ['mathematics'] }

const specialShChebyuPoly: NodeTypeDefinition = { id: 'scipy.sh-chebyu-poly', name: 'Shifted Chebyshev U Poly', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_sh_chebyu_poly', tags: ['mathematics'] }

const specialShJacobiPoly: NodeTypeDefinition = { id: 'scipy.sh-jacobi-poly', name: 'Shifted Jacobi Poly', category: 'special-functions', icon: 'J', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }, { name: 'p', label: 'p', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }], python_handler: 'special_sh_jacobi_poly', tags: ['mathematics'] }

const specialShLegendrePoly: NodeTypeDefinition = { id: 'scipy.sh-legendre-poly', name: 'Shifted Legendre Poly', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_sh_legendre_poly', tags: ['mathematics'] }

const specialSinc: NodeTypeDefinition = { id: 'scipy.sinc', name: 'Sinc', category: 'special-functions', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_sinc', tags: ['mathematics'] }

const specialSindg: NodeTypeDefinition = { id: 'scipy.sindg', name: 'Sine (degrees)', category: 'special-functions', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'Degrees', type: 'number', default: 45 }], python_handler: 'special_sindg', tags: ['mathematics'] }

const specialSmirnov: NodeTypeDefinition = { id: 'scipy.smirnov', name: 'Smirnov Distribution', category: 'special-functions', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'd', label: 'd', type: 'number', default: 0.5 }], python_handler: 'special_smirnov', tags: ['mathematics'] }

const specialSmirnovi: NodeTypeDefinition = { id: 'scipy.smirnovi', name: 'Smirnov Inverse', category: 'special-functions', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_smirnovi', tags: ['mathematics'] }

const specialSoftmax: NodeTypeDefinition = { id: 'scipy.softmax-special', name: 'Softmax', category: 'special-functions', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'special_softmax_special', tags: ['mathematics'] }

const specialSoftplus: NodeTypeDefinition = { id: 'scipy.softplus', name: 'Softplus', category: 'special-functions', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_softplus', tags: ['mathematics'] }

const specialSpence: NodeTypeDefinition = { id: 'scipy.spence', name: 'Spence Function', category: 'special-functions', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'number', default: 1 }], python_handler: 'special_spence', tags: ['mathematics'] }

export function registerScipyBatchBn() {
  registerNodeType(specialProRad2)
  registerNodeType(specialProRad2Cv)
  registerNodeType(specialPseudoHuber)
  registerNodeType(specialRadian)
  registerNodeType(specialRelEntr)
  registerNodeType(specialRgamma)
  registerNodeType(specialRiccatiJn)
  registerNodeType(specialRiccatiYn)
  registerNodeType(specialRound)
  registerNodeType(specialShChebytPoly)
  registerNodeType(specialShChebyuPoly)
  registerNodeType(specialShJacobiPoly)
  registerNodeType(specialShLegendrePoly)
  registerNodeType(specialSinc)
  registerNodeType(specialSindg)
  registerNodeType(specialSmirnov)
  registerNodeType(specialSmirnovi)
  registerNodeType(specialSoftmax)
  registerNodeType(specialSoftplus)
  registerNodeType(specialSpence)
}
