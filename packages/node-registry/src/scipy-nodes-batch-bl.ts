import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialNcfdtrinc: NodeTypeDefinition = { id: 'scipy.ncfdtrinc', name: 'NC F Inv nc', category: 'special-functions', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'dfn', label: 'dfn', type: 'number', default: 5 }, { name: 'dfd', label: 'dfd', type: 'number', default: 10 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'f', label: 'f', type: 'number', default: 2 }], python_handler: 'special_ncfdtrinc', tags: ['mathematics'] }

const specialNctdtr: NodeTypeDefinition = { id: 'scipy.nctdtr', name: 'NC t-Distribution CDF', category: 'special-functions', icon: 't', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'df', label: 'df', type: 'number', default: 5 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }, { name: 't', label: 't', type: 'number', default: 2 }], python_handler: 'special_nctdtr', tags: ['mathematics'] }

const specialNctdtridf: NodeTypeDefinition = { id: 'scipy.nctdtridf', name: 'NC t Inv df', category: 'special-functions', icon: 't', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }, { name: 't', label: 't', type: 'number', default: 2 }], python_handler: 'special_nctdtridf', tags: ['mathematics'] }

const specialNctdtrinc: NodeTypeDefinition = { id: 'scipy.nctdtrinc', name: 'NC t Inv nc', category: 'special-functions', icon: 't', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'df', label: 'df', type: 'number', default: 5 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 't', label: 't', type: 'number', default: 2 }], python_handler: 'special_nctdtrinc', tags: ['mathematics'] }

const specialNctdtrit: NodeTypeDefinition = { id: 'scipy.nctdtrit', name: 'NC t Inv t', category: 'special-functions', icon: 't', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'df', label: 'df', type: 'number', default: 5 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_nctdtrit', tags: ['mathematics'] }

const specialNdtr: NodeTypeDefinition = { id: 'scipy.ndtr', name: 'Normal CDF', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_ndtr', tags: ['mathematics'] }

const specialNdtri: NodeTypeDefinition = { id: 'scipy.ndtri', name: 'Normal Inv CDF', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_ndtri', tags: ['mathematics'] }

const specialNdtriExp: NodeTypeDefinition = { id: 'scipy.ndtri-exp', name: 'Normal Inv CDF (exp)', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'y', label: 'y', type: 'number', default: -1 }], python_handler: 'special_ndtri_exp', tags: ['mathematics'] }

const specialNrdtrimn: NodeTypeDefinition = { id: 'scipy.nrdtrimn', name: 'Normal Inv Mean', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'x', label: 'x', type: 'number', default: 0 }, { name: 'std', label: 'std', type: 'number', default: 1 }], python_handler: 'special_nrdtrimn', tags: ['mathematics'] }

const specialNrdtrisd: NodeTypeDefinition = { id: 'scipy.nrdtrisd', name: 'Normal Inv Std', category: 'special-functions', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'x', label: 'x', type: 'number', default: 0 }, { name: 'mn', label: 'mean', type: 'number', default: 0 }], python_handler: 'special_nrdtrisd', tags: ['mathematics'] }

const specialOblAng1: NodeTypeDefinition = { id: 'scipy.obl-ang1', name: 'Oblate Angular 1', category: 'special-functions', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_obl_ang1', tags: ['mathematics'] }

const specialOblAng1Cv: NodeTypeDefinition = { id: 'scipy.obl-ang1-cv', name: 'Oblate Angular 1 CV', category: 'special-functions', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'cv', label: 'cv', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_obl_ang1_cv', tags: ['mathematics'] }

const specialOblCv: NodeTypeDefinition = { id: 'scipy.obl-cv', name: 'Oblate Characteristic', category: 'special-functions', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }], python_handler: 'special_obl_cv', tags: ['mathematics'] }

const specialOblCvSeq: NodeTypeDefinition = { id: 'scipy.obl-cv-seq', name: 'Oblate Char Sequence', category: 'special-functions', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'c', label: 'c', type: 'number', default: 1 }], python_handler: 'special_obl_cv_seq', tags: ['mathematics'] }

const specialOblRad1: NodeTypeDefinition = { id: 'scipy.obl-rad1', name: 'Oblate Radial 1', category: 'special-functions', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_obl_rad1', tags: ['mathematics'] }

const specialOblRad1Cv: NodeTypeDefinition = { id: 'scipy.obl-rad1-cv', name: 'Oblate Radial 1 CV', category: 'special-functions', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'cv', label: 'cv', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_obl_rad1_cv', tags: ['mathematics'] }

const specialOblRad2: NodeTypeDefinition = { id: 'scipy.obl-rad2', name: 'Oblate Radial 2', category: 'special-functions', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_obl_rad2', tags: ['mathematics'] }

const specialOblRad2Cv: NodeTypeDefinition = { id: 'scipy.obl-rad2-cv', name: 'Oblate Radial 2 CV', category: 'special-functions', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'c', label: 'c', type: 'number', default: 1 }, { name: 'cv', label: 'cv', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1 }], python_handler: 'special_obl_rad2_cv', tags: ['mathematics'] }

const specialOrthoGroup: NodeTypeDefinition = { id: 'scipy.special-ortho-group', name: 'Special Orthogonal Group', category: 'statistics', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'dim', label: 'Dimension', type: 'number', default: 3 }, { name: 'size', label: 'Size', type: 'number', default: 1 }], python_handler: 'special_ortho_group', tags: ['mathematics'] }

const specialOwensT: NodeTypeDefinition = { id: 'scipy.owens-t', name: "Owen's T Function", category: 'special-functions', icon: 'T', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'h', label: 'h', type: 'number', default: 0 }, { name: 'a', label: 'a', type: 'number', default: 0 }], python_handler: 'special_owens_t', tags: ['mathematics'] }

export function registerScipyBatchBl() {
  registerNodeType(specialNcfdtrinc)
  registerNodeType(specialNctdtr)
  registerNodeType(specialNctdtridf)
  registerNodeType(specialNctdtrinc)
  registerNodeType(specialNctdtrit)
  registerNodeType(specialNdtr)
  registerNodeType(specialNdtri)
  registerNodeType(specialNdtriExp)
  registerNodeType(specialNrdtrimn)
  registerNodeType(specialNrdtrisd)
  registerNodeType(specialOblAng1)
  registerNodeType(specialOblAng1Cv)
  registerNodeType(specialOblCv)
  registerNodeType(specialOblCvSeq)
  registerNodeType(specialOblRad1)
  registerNodeType(specialOblRad1Cv)
  registerNodeType(specialOblRad2)
  registerNodeType(specialOblRad2Cv)
  registerNodeType(specialOrthoGroup)
  registerNodeType(specialOwensT)
}
