import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialPbdnSeq: NodeTypeDefinition = { id: 'scipy.pbdn-seq', name: 'Parabolic Cylinder DN Seq', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'z', label: 'z', type: 'number', default: 1 }], python_handler: 'special_pbdn_seq', tags: ['mathematics'] }

const specialPbdv: NodeTypeDefinition = { id: 'scipy.pbdv', name: 'Parabolic Cylinder Dv', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'v', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_pbdv', tags: ['mathematics'] }

const specialPbdvSeq: NodeTypeDefinition = { id: 'scipy.pbdv-seq', name: 'Parabolic Cylinder Dv Seq', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'v', label: 'v', type: 'number', default: 5 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_pbdv_seq', tags: ['mathematics'] }

const specialPbvv: NodeTypeDefinition = { id: 'scipy.pbvv', name: 'Parabolic Cylinder Vv', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'v', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_pbvv', tags: ['mathematics'] }

const specialPbvvSeq: NodeTypeDefinition = { id: 'scipy.pbvv-seq', name: 'Parabolic Cylinder Vv Seq', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'v', label: 'v', type: 'number', default: 5 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_pbvv_seq', tags: ['mathematics'] }

const specialPbwa: NodeTypeDefinition = { id: 'scipy.pbwa', name: 'Parabolic Cylinder W', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_pbwa', tags: ['mathematics'] }

const specialPdtr: NodeTypeDefinition = { id: 'scipy.pdtr', name: 'Poisson CDF', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'm', label: 'mean', type: 'number', default: 3 }], python_handler: 'special_pdtr', tags: ['mathematics'] }

const specialPdtrc: NodeTypeDefinition = { id: 'scipy.pdtrc', name: 'Poisson Survival', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'm', label: 'mean', type: 'number', default: 3 }], python_handler: 'special_pdtrc', tags: ['mathematics'] }

const specialPdtri: NodeTypeDefinition = { id: 'scipy.pdtri', name: 'Poisson Inv CDF', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_pdtri', tags: ['mathematics'] }

const specialPdtrik: NodeTypeDefinition = { id: 'scipy.pdtrik', name: 'Poisson Inv k', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'm', label: 'mean', type: 'number', default: 3 }], python_handler: 'special_pdtrik', tags: ['mathematics'] }

const specialPerm: NodeTypeDefinition = { id: 'scipy.perm', name: 'Permutation', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'N', label: 'N', type: 'number', default: 10 }, { name: 'k', label: 'k', type: 'number', default: 5 }], python_handler: 'special_perm', tags: ['mathematics'] }

const specialPoch: NodeTypeDefinition = { id: 'scipy.poch', name: 'Pochhammer Symbol', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'number', default: 1 }, { name: 'm', label: 'm', type: 'number', default: 1 }], python_handler: 'special_poch', tags: ['mathematics'] }

const specialPolygamma: NodeTypeDefinition = { id: 'scipy.polygamma', name: 'Polygamma', category: 'special-functions', icon: 'ψ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_polygamma', tags: ['mathematics'] }

const specialPowm1: NodeTypeDefinition = { id: 'scipy.powm1', name: 'x^y - 1', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }, { name: 'y', label: 'y', type: 'number', default: 0.01 }], python_handler: 'special_powm1', tags: ['mathematics'] }

const specialProAng1: NodeTypeDefinition = { id: 'scipy.pro-ang1', name: 'Prolate Angular 1', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_pro_ang1', tags: ['mathematics'] }

const specialProAng1Cv: NodeTypeDefinition = { id: 'scipy.pro-ang1-cv', name: 'Prolate Angular 1 CV', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'cv', label: 'cv', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_pro_ang1_cv', tags: ['mathematics'] }

const specialProCv: NodeTypeDefinition = { id: 'scipy.pro-cv', name: 'Prolate Characteristic', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }], python_handler: 'special_pro_cv', tags: ['mathematics'] }

const specialProCvSeq: NodeTypeDefinition = { id: 'scipy.pro-cv-seq', name: 'Prolate Char Sequence', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'c', label: 'c', type: 'number', default: 1 }], python_handler: 'special_pro_cv_seq', tags: ['mathematics'] }

const specialProRad1: NodeTypeDefinition = { id: 'scipy.pro-rad1', name: 'Prolate Radial 1', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_pro_rad1', tags: ['mathematics'] }

const specialProRad1Cv: NodeTypeDefinition = { id: 'scipy.pro-rad1-cv', name: 'Prolate Radial 1 CV', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'cv', label: 'cv', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_pro_rad1_cv', tags: ['mathematics'] }

export function registerScipyBatchBm() {
  registerNodeType(specialPbdnSeq)
  registerNodeType(specialPbdv)
  registerNodeType(specialPbdvSeq)
  registerNodeType(specialPbvv)
  registerNodeType(specialPbvvSeq)
  registerNodeType(specialPbwa)
  registerNodeType(specialPdtr)
  registerNodeType(specialPdtrc)
  registerNodeType(specialPdtri)
  registerNodeType(specialPdtrik)
  registerNodeType(specialPerm)
  registerNodeType(specialPoch)
  registerNodeType(specialPolygamma)
  registerNodeType(specialPowm1)
  registerNodeType(specialProAng1)
  registerNodeType(specialProAng1Cv)
  registerNodeType(specialProCv)
  registerNodeType(specialProCvSeq)
  registerNodeType(specialProRad1)
  registerNodeType(specialProRad1Cv)
}
