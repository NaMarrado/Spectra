import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialSphHarmY: NodeTypeDefinition = { id: 'scipy.sph-harm-y', name: 'Spherical Harmonic Y', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'l', label: 'l', type: 'number', default: 0 }, { name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'theta', label: 'theta', type: 'number', default: 0 }, { name: 'phi', label: 'phi', type: 'number', default: 0 }], python_handler: 'special_sph_harm_y', tags: ['mathematics', 'quantum', 'optics'] }

const specialSphHarmYAll: NodeTypeDefinition = { id: 'scipy.sph-harm-y-all', name: 'Spherical Harmonic Y All', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'l', label: 'l', type: 'number', default: 5 }, { name: 'theta', label: 'theta', type: 'number', default: 0 }, { name: 'phi', label: 'phi', type: 'number', default: 0 }], python_handler: 'special_sph_harm_y_all', tags: ['mathematics', 'quantum'] }

const specialSphLegendreP: NodeTypeDefinition = { id: 'scipy.sph-legendre-p', name: 'Spherical Legendre P', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'theta', label: 'theta', type: 'number', default: 0 }], python_handler: 'special_sph_legendre_p', tags: ['mathematics'] }

const specialSphLegendrePAll: NodeTypeDefinition = { id: 'scipy.sph-legendre-p-all', name: 'Spherical Legendre P All', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'theta', label: 'theta', type: 'number', default: 0 }], python_handler: 'special_sph_legendre_p_all', tags: ['mathematics'] }

const specialSphericalIn: NodeTypeDefinition = { id: 'scipy.spherical-in', name: 'Spherical Bessel In', category: 'special-functions', icon: 'I', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'z', label: 'z', type: 'number', default: 1 }], python_handler: 'special_spherical_in', tags: ['mathematics'] }

const specialSphericalJn: NodeTypeDefinition = { id: 'scipy.spherical-jn', name: 'Spherical Bessel Jn', category: 'special-functions', icon: 'J', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'z', label: 'z', type: 'number', default: 1 }], python_handler: 'special_spherical_jn', tags: ['mathematics', 'optics'] }

const specialSphericalKn: NodeTypeDefinition = { id: 'scipy.spherical-kn', name: 'Spherical Bessel Kn', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'z', label: 'z', type: 'number', default: 1 }], python_handler: 'special_spherical_kn', tags: ['mathematics'] }

const specialSphericalYn: NodeTypeDefinition = { id: 'scipy.spherical-yn', name: 'Spherical Bessel Yn', category: 'special-functions', icon: 'Y', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'z', label: 'z', type: 'number', default: 1 }], python_handler: 'special_spherical_yn', tags: ['mathematics'] }

const specialStdtr: NodeTypeDefinition = { id: 'scipy.stdtr', name: 'Student t CDF', category: 'special-functions', icon: 't', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'df', label: 'df', type: 'number', default: 5 }, { name: 't', label: 't', type: 'number', default: 2 }], python_handler: 'special_stdtr', tags: ['mathematics'] }

const specialStdtridf: NodeTypeDefinition = { id: 'scipy.stdtridf', name: 'Student t Inv df', category: 'special-functions', icon: 't', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 't', label: 't', type: 'number', default: 2 }], python_handler: 'special_stdtridf', tags: ['mathematics'] }

const specialStdtrit: NodeTypeDefinition = { id: 'scipy.stdtrit', name: 'Student t Inv t', category: 'special-functions', icon: 't', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'df', label: 'df', type: 'number', default: 5 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_stdtrit', tags: ['mathematics'] }

const specialStirling2: NodeTypeDefinition = { id: 'scipy.stirling2', name: 'Stirling Number 2nd Kind', category: 'special-functions', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'N', label: 'N', type: 'number', default: 5 }, { name: 'K', label: 'K', type: 'number', default: 2 }], python_handler: 'special_stirling2', tags: ['mathematics'] }

const specialStruve: NodeTypeDefinition = { id: 'scipy.struve', name: 'Struve Function', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'v', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_struve', tags: ['mathematics'] }

const specialTandg: NodeTypeDefinition = { id: 'scipy.tandg', name: 'Tangent (degrees)', category: 'special-functions', icon: 't', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'Degrees', type: 'number', default: 45 }], python_handler: 'special_tandg', tags: ['mathematics'] }

const specialTklmbda: NodeTypeDefinition = { id: 'scipy.tklmbda', name: 'Tukey Lambda CDF', category: 'special-functions', icon: 'T', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0 }, { name: 'lam', label: 'Lambda', type: 'number', default: 0 }], python_handler: 'special_tklmbda', tags: ['mathematics'] }

const specialVoigtProfile: NodeTypeDefinition = { id: 'scipy.voigt-profile', name: 'Voigt Profile', category: 'special-functions', icon: 'V', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0 }, { name: 'sigma', label: 'Sigma', type: 'number', default: 1 }, { name: 'gamma', label: 'Gamma', type: 'number', default: 1 }], python_handler: 'special_voigt_profile', tags: ['mathematics', 'optics'] }

const specialWofz: NodeTypeDefinition = { id: 'scipy.wofz', name: 'Faddeeva Function', category: 'special-functions', icon: 'W', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'text', default: '1+0j' }], python_handler: 'special_wofz', tags: ['mathematics'] }

const specialWrightBessel: NodeTypeDefinition = { id: 'scipy.wright-bessel', name: 'Wright Bessel', category: 'special-functions', icon: 'W', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_wright_bessel', tags: ['mathematics'] }

const specialWrightomega: NodeTypeDefinition = { id: 'scipy.wrightomega', name: 'Wright Omega', category: 'special-functions', icon: 'W', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'text', default: '1+0j' }], python_handler: 'special_wrightomega', tags: ['mathematics'] }

const specialXlog1py: NodeTypeDefinition = { id: 'scipy.xlog1py', name: 'x*log(1+y)', category: 'special-functions', icon: 'x', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }, { name: 'y', label: 'y', type: 'number', default: 1 }], python_handler: 'special_xlog1py', tags: ['mathematics'] }

export function registerScipyBatchBo() {
  registerNodeType(specialSphHarmY)
  registerNodeType(specialSphHarmYAll)
  registerNodeType(specialSphLegendreP)
  registerNodeType(specialSphLegendrePAll)
  registerNodeType(specialSphericalIn)
  registerNodeType(specialSphericalJn)
  registerNodeType(specialSphericalKn)
  registerNodeType(specialSphericalYn)
  registerNodeType(specialStdtr)
  registerNodeType(specialStdtridf)
  registerNodeType(specialStdtrit)
  registerNodeType(specialStirling2)
  registerNodeType(specialStruve)
  registerNodeType(specialTandg)
  registerNodeType(specialTklmbda)
  registerNodeType(specialVoigtProfile)
  registerNodeType(specialWofz)
  registerNodeType(specialWrightBessel)
  registerNodeType(specialWrightomega)
  registerNodeType(specialXlog1py)
}
