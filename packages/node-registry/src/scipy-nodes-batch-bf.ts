import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialFresnel: NodeTypeDefinition = { id: 'scipy.fresnel', name: 'Fresnel Integrals', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'S, C', required: false }], params: [{ name: 'z', label: 'z', type: 'number', default: 1 }], python_handler: 'special_fresnel', tags: ['mathematics', 'optics'] }

const specialFresnelZeros: NodeTypeDefinition = { id: 'scipy.fresnel-zeros', name: 'Fresnel Zeros', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_fresnel_zeros', tags: ['mathematics'] }

const specialFresnelcZeros: NodeTypeDefinition = { id: 'scipy.fresnelc-zeros', name: 'Fresnel C Zeros', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_fresnelc_zeros', tags: ['mathematics'] }

const specialFresnelsZeros: NodeTypeDefinition = { id: 'scipy.fresnels-zeros', name: 'Fresnel S Zeros', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_fresnels_zeros', tags: ['mathematics'] }

const specialGammaFull: NodeTypeDefinition = { id: 'scipy.gamma-full', name: 'Gamma Function', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_gamma_full', tags: ['mathematics'] }

const specialGammainc: NodeTypeDefinition = { id: 'scipy.gammainc', name: 'Incomplete Gamma', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_gammainc', tags: ['mathematics'] }

const specialGammaincc: NodeTypeDefinition = { id: 'scipy.gammaincc', name: 'Complement Inc Gamma', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_gammaincc', tags: ['mathematics'] }

const specialGammainccinv: NodeTypeDefinition = { id: 'scipy.gammainccinv', name: 'Inv Complement Inc Gamma', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_gammainccinv', tags: ['mathematics'] }

const specialGammaincinv: NodeTypeDefinition = { id: 'scipy.gammaincinv', name: 'Inv Inc Gamma', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_gammaincinv', tags: ['mathematics'] }

const specialGammalnFull: NodeTypeDefinition = { id: 'scipy.gammaln-full', name: 'Log Gamma', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_gammaln_full', tags: ['mathematics'] }

const specialGammasgn: NodeTypeDefinition = { id: 'scipy.gammasgn', name: 'Gamma Sign', category: 'special-functions', icon: 'Γ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Sign', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_gammasgn', tags: ['mathematics'] }

const specialGdtr: NodeTypeDefinition = { id: 'scipy.gdtr', name: 'Gamma CDF', category: 'special-functions', icon: 'G', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_gdtr', tags: ['mathematics'] }

const specialGdtrc: NodeTypeDefinition = { id: 'scipy.gdtrc', name: 'Gamma Survival', category: 'special-functions', icon: 'G', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_gdtrc', tags: ['mathematics'] }

const specialGdtria: NodeTypeDefinition = { id: 'scipy.gdtria', name: 'Gamma Inv a', category: 'special-functions', icon: 'G', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_gdtria', tags: ['mathematics'] }

const specialGdtrib: NodeTypeDefinition = { id: 'scipy.gdtrib', name: 'Gamma Inv b', category: 'special-functions', icon: 'G', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_gdtrib', tags: ['mathematics'] }

const specialGdtrix: NodeTypeDefinition = { id: 'scipy.gdtrix', name: 'Gamma Inv x', category: 'special-functions', icon: 'G', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_gdtrix', tags: ['mathematics'] }

const specialGegenbauerPoly: NodeTypeDefinition = { id: 'scipy.gegenbauer-poly', name: 'Gegenbauer Polynomial', category: 'special-functions', icon: 'G', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.5 }], python_handler: 'special_gegenbauer_poly', tags: ['mathematics'] }

const specialGenlaguarrePoly: NodeTypeDefinition = { id: 'scipy.genlaguerre-poly', name: 'Gen. Laguerre Polynomial', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0 }], python_handler: 'special_genlaguerre_poly', tags: ['mathematics'] }

const specialH1vp: NodeTypeDefinition = { id: 'scipy.h1vp', name: 'Hankel H1 Derivative', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'Order', type: 'number', default: 0 }, { name: 'z', label: 'z', type: 'number', default: 1 }, { name: 'n', label: 'Deriv Order', type: 'number', default: 1 }], python_handler: 'special_h1vp', tags: ['mathematics'] }

const specialH2vp: NodeTypeDefinition = { id: 'scipy.h2vp', name: 'Hankel H2 Derivative', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'Order', type: 'number', default: 0 }, { name: 'z', label: 'z', type: 'number', default: 1 }, { name: 'n', label: 'Deriv Order', type: 'number', default: 1 }], python_handler: 'special_h2vp', tags: ['mathematics'] }

export function registerScipyBatchBf() {
  registerNodeType(specialFresnel)
  registerNodeType(specialFresnelZeros)
  registerNodeType(specialFresnelcZeros)
  registerNodeType(specialFresnelsZeros)
  registerNodeType(specialGammaFull)
  registerNodeType(specialGammainc)
  registerNodeType(specialGammaincc)
  registerNodeType(specialGammainccinv)
  registerNodeType(specialGammaincinv)
  registerNodeType(specialGammalnFull)
  registerNodeType(specialGammasgn)
  registerNodeType(specialGdtr)
  registerNodeType(specialGdtrc)
  registerNodeType(specialGdtria)
  registerNodeType(specialGdtrib)
  registerNodeType(specialGdtrix)
  registerNodeType(specialGegenbauerPoly)
  registerNodeType(specialGenlaguarrePoly)
  registerNodeType(specialH1vp)
  registerNodeType(specialH2vp)
}
