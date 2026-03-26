import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialChndtrinc: NodeTypeDefinition = { id: 'scipy.chndtrinc', name: 'Non-central Chi2 Inv nc', category: 'special-functions', icon: 'X', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 2 }, { name: 'df', label: 'df', type: 'number', default: 5 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_chndtrinc', tags: ['mathematics'] }

const specialChndtrix: NodeTypeDefinition = { id: 'scipy.chndtrix', name: 'Non-central Chi2 Inv x', category: 'special-functions', icon: 'X', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'df', label: 'df', type: 'number', default: 5 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }], python_handler: 'special_chndtrix', tags: ['mathematics'] }

const specialComb: NodeTypeDefinition = { id: 'scipy.comb', name: 'Combination', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'N', label: 'N', type: 'number', default: 10 }, { name: 'k', label: 'k', type: 'number', default: 5 }], python_handler: 'special_comb', tags: ['mathematics'] }

const specialCosdg: NodeTypeDefinition = { id: 'scipy.cosdg', name: 'Cosine (degrees)', category: 'special-functions', icon: 'c', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'Degrees', type: 'number', default: 45 }], python_handler: 'special_cosdg', tags: ['mathematics'] }

const specialCosm1: NodeTypeDefinition = { id: 'scipy.cosm1', name: 'cos(x) - 1', category: 'special-functions', icon: 'c', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.01 }], python_handler: 'special_cosm1', tags: ['mathematics'] }

const specialCotdg: NodeTypeDefinition = { id: 'scipy.cotdg', name: 'Cotangent (degrees)', category: 'special-functions', icon: 'c', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'Degrees', type: 'number', default: 45 }], python_handler: 'special_cotdg', tags: ['mathematics'] }

const specialDawsn: NodeTypeDefinition = { id: 'scipy.dawsn', name: 'Dawson Function', category: 'special-functions', icon: 'D', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_dawsn', tags: ['mathematics'] }

const specialDigamma: NodeTypeDefinition = { id: 'scipy.digamma', name: 'Digamma Function', category: 'special-functions', icon: 'ψ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'number', default: 1 }], python_handler: 'special_digamma', tags: ['mathematics'] }

const specialDiric: NodeTypeDefinition = { id: 'scipy.diric', name: 'Dirichlet Function', category: 'special-functions', icon: 'D', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }, { name: 'n', label: 'n', type: 'number', default: 5 }], python_handler: 'special_diric', tags: ['mathematics'] }

const specialEllipHarm: NodeTypeDefinition = { id: 'scipy.ellip-harm', name: 'Ellipsoidal Harmonic', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'h2', label: 'h2', type: 'number', default: 1 }, { name: 'k2', label: 'k2', type: 'number', default: 1 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'p', label: 'p', type: 'number', default: 0 }, { name: 's', label: 's', type: 'number', default: 1 }], python_handler: 'special_ellip_harm', tags: ['mathematics'] }

const specialEllipHarm2: NodeTypeDefinition = { id: 'scipy.ellip-harm-2', name: 'Ellipsoidal Harmonic 2', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'h2', label: 'h2', type: 'number', default: 1 }, { name: 'k2', label: 'k2', type: 'number', default: 1 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'p', label: 'p', type: 'number', default: 0 }, { name: 's', label: 's', type: 'number', default: 1 }], python_handler: 'special_ellip_harm_2', tags: ['mathematics'] }

const specialEllipNormal: NodeTypeDefinition = { id: 'scipy.ellip-normal', name: 'Ellipsoidal Normal', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'h2', label: 'h2', type: 'number', default: 1 }, { name: 'k2', label: 'k2', type: 'number', default: 1 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'p', label: 'p', type: 'number', default: 0 }], python_handler: 'special_ellip_normal', tags: ['mathematics'] }

const specialEllipe: NodeTypeDefinition = { id: 'scipy.ellipe', name: 'Complete Elliptic E', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0.5 }], python_handler: 'special_ellipe', tags: ['mathematics', 'optics'] }

const specialEllipeinc: NodeTypeDefinition = { id: 'scipy.ellipeinc', name: 'Incomplete Elliptic E', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'phi', label: 'phi', type: 'number', default: 1 }, { name: 'm', label: 'm', type: 'number', default: 0.5 }], python_handler: 'special_ellipeinc', tags: ['mathematics', 'optics'] }

const specialEllipj: NodeTypeDefinition = { id: 'scipy.ellipj', name: 'Jacobi Elliptic', category: 'special-functions', icon: 'J', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'sn,cn,dn,ph', required: false }], params: [{ name: 'u', label: 'u', type: 'number', default: 1 }, { name: 'm', label: 'm', type: 'number', default: 0.5 }], python_handler: 'special_ellipj', tags: ['mathematics', 'optics'] }

const specialEllipk: NodeTypeDefinition = { id: 'scipy.ellipk', name: 'Complete Elliptic K', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0.5 }], python_handler: 'special_ellipk', tags: ['mathematics', 'optics'] }

const specialEllipkinc: NodeTypeDefinition = { id: 'scipy.ellipkinc', name: 'Incomplete Elliptic K', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'phi', label: 'phi', type: 'number', default: 1 }, { name: 'm', label: 'm', type: 'number', default: 0.5 }], python_handler: 'special_ellipkinc', tags: ['mathematics', 'optics'] }

const specialEllipkm1: NodeTypeDefinition = { id: 'scipy.ellipkm1', name: 'Complete Elliptic K (1-m)', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_ellipkm1', tags: ['mathematics'] }

const specialElliprc: NodeTypeDefinition = { id: 'scipy.elliprc', name: 'Carlson RC', category: 'special-functions', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.5 }, { name: 'y', label: 'y', type: 'number', default: 1 }], python_handler: 'special_elliprc', tags: ['mathematics'] }

const specialElliprd: NodeTypeDefinition = { id: 'scipy.elliprd', name: 'Carlson RD', category: 'special-functions', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.5 }, { name: 'y', label: 'y', type: 'number', default: 1 }, { name: 'z', label: 'z', type: 'number', default: 2 }], python_handler: 'special_elliprd', tags: ['mathematics'] }

export function registerScipyBatchBc() {
  registerNodeType(specialChndtrinc)
  registerNodeType(specialChndtrix)
  registerNodeType(specialComb)
  registerNodeType(specialCosdg)
  registerNodeType(specialCosm1)
  registerNodeType(specialCotdg)
  registerNodeType(specialDawsn)
  registerNodeType(specialDigamma)
  registerNodeType(specialDiric)
  registerNodeType(specialEllipHarm)
  registerNodeType(specialEllipHarm2)
  registerNodeType(specialEllipNormal)
  registerNodeType(specialEllipe)
  registerNodeType(specialEllipeinc)
  registerNodeType(specialEllipj)
  registerNodeType(specialEllipk)
  registerNodeType(specialEllipkinc)
  registerNodeType(specialEllipkm1)
  registerNodeType(specialElliprc)
  registerNodeType(specialElliprd)
}
