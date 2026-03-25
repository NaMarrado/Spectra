import { NodeTypeDefinition, registerNodeType } from '@spectra/graph-engine';

const ncfdtrinc: NodeTypeDefinition = { id: 'scipy.special.ncfdtrinc', label: 'NC F Distribution (inc)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'dfn', label: 'dfn', type: 'number', required: true, default: 5.0 }, { id: 'dfd', label: 'dfd', type: 'number', required: true, default: 10.0 }, { id: 'p', label: 'p', type: 'number', required: true, default: 0.5 }, { id: 'f', label: 'f', type: 'number', required: true, default: 2.0 }] };

const nctdtr: NodeTypeDefinition = { id: 'scipy.special.nctdtr', label: 'NC t Distribution', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'df', label: 'df', type: 'number', required: true, default: 5.0 }, { id: 'nc', label: 'nc', type: 'number', required: true, default: 1.0 }, { id: 't', label: 't', type: 'number', required: true, default: 2.0 }] };

const nctdtridf: NodeTypeDefinition = { id: 'scipy.special.nctdtridf', label: 'NC t Distribution (inv df)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'p', label: 'p', type: 'number', required: true, default: 0.5 }, { id: 'nc', label: 'nc', type: 'number', required: true, default: 1.0 }, { id: 't', label: 't', type: 'number', required: true, default: 2.0 }] };

const nctdtrinc: NodeTypeDefinition = { id: 'scipy.special.nctdtrinc', label: 'NC t Distribution (inv nc)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'df', label: 'df', type: 'number', required: true, default: 5.0 }, { id: 'p', label: 'p', type: 'number', required: true, default: 0.5 }, { id: 't', label: 't', type: 'number', required: true, default: 2.0 }] };

const nctdtrit: NodeTypeDefinition = { id: 'scipy.special.nctdtrit', label: 'NC t Distribution (inv t)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'df', label: 'df', type: 'number', required: true, default: 5.0 }, { id: 'nc', label: 'nc', type: 'number', required: true, default: 1.0 }, { id: 'p', label: 'p', type: 'number', required: true, default: 0.5 }] };

const ndtr: NodeTypeDefinition = { id: 'scipy.special.ndtr', label: 'Normal Distribution CDF', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'x', label: 'x', type: 'number', required: true, default: 0.0 }] };

const ndtri: NodeTypeDefinition = { id: 'scipy.special.ndtri', label: 'Normal Distribution (inv)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'y', label: 'y', type: 'number', required: true, default: 0.5 }] };

const ndtri_exp: NodeTypeDefinition = { id: 'scipy.special.ndtri_exp', label: 'Normal Distribution (inv exp)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'y', label: 'y', type: 'number', required: true, default: 0.5 }] };

const nrdtrimn: NodeTypeDefinition = { id: 'scipy.special.nrdtrimn', label: 'Non-central t (inv mean)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'p', label: 'p', type: 'number', required: true, default: 0.5 }, { id: 'x', label: 'x', type: 'number', required: true, default: 1.0 }, { id: 'std', label: 'std', type: 'number', required: true, default: 1.0 }] };

const nrdtrisd: NodeTypeDefinition = { id: 'scipy.special.nrdtrisd', label: 'Non-central t (inv std)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'p', label: 'p', type: 'number', required: true, default: 0.5 }, { id: 'x', label: 'x', type: 'number', required: true, default: 1.0 }, { id: 'mn', label: 'mn', type: 'number', required: true, default: 0.0 }] };

const obl_ang1: NodeTypeDefinition = { id: 'scipy.special.obl_ang1', label: 'Oblate Angular (1st)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }, { id: 'derivative', label: 'Derivative', type: 'number', required: true }], params: [{ id: 'm', label: 'm', type: 'number', required: true, default: 0 }, { id: 'n', label: 'n', type: 'number', required: true, default: 0 }, { id: 'c', label: 'c', type: 'number', required: true, default: 0.0 }, { id: 'x', label: 'x', type: 'number', required: true, default: 0.0 }] };

const obl_ang1_cv: NodeTypeDefinition = { id: 'scipy.special.obl_ang1_cv', label: 'Oblate Angular CV (1st)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }, { id: 'derivative', label: 'Derivative', type: 'number', required: true }], params: [{ id: 'm', label: 'm', type: 'number', required: true, default: 0 }, { id: 'n', label: 'n', type: 'number', required: true, default: 0 }, { id: 'c', label: 'c', type: 'number', required: true, default: 0.0 }, { id: 'cv', label: 'cv', type: 'number', required: true, default: 0.0 }, { id: 'x', label: 'x', type: 'number', required: true, default: 0.0 }] };

const obl_cv: NodeTypeDefinition = { id: 'scipy.special.obl_cv', label: 'Oblate Characteristic Value', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], params: [{ id: 'm', label: 'm', type: 'number', required: true, default: 0 }, { id: 'n', label: 'n', type: 'number', required: true, default: 0 }, { id: 'c', label: 'c', type: 'number', required: true, default: 0.0 }] };

const obl_cv_seq: NodeTypeDefinition = { id: 'scipy.special.obl_cv_seq', label: 'Oblate CV Sequence', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'values', label: 'Values', type: 'number', required: true }], params: [{ id: 'm', label: 'm', type: 'number', required: true, default: 0 }, { id: 'n', label: 'n', type: 'number', required: true, default: 0 }, { id: 'c', label: 'c', type: 'number', required: true, default: 0.0 }] };

const obl_rad1: NodeTypeDefinition = { id: 'scipy.special.obl_rad1', label: 'Oblate Radial (1st)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }, { id: 'derivative', label: 'Derivative', type: 'number', required: true }], params: [{ id: 'm', label: 'm', type: 'number', required: true, default: 0 }, { id: 'n', label: 'n', type: 'number', required: true, default: 0 }, { id: 'c', label: 'c', type: 'number', required: true, default: 0.0 }, { id: 'x', label: 'x', type: 'number', required: true, default: 0.0 }] };

const obl_rad1_cv: NodeTypeDefinition = { id: 'scipy.special.obl_rad1_cv', label: 'Oblate Radial CV (1st)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }, { id: 'derivative', label: 'Derivative', type: 'number', required: true }], params: [{ id: 'm', label: 'm', type: 'number', required: true, default: 0 }, { id: 'n', label: 'n', type: 'number', required: true, default: 0 }, { id: 'c', label: 'c', type: 'number', required: true, default: 0.0 }, { id: 'cv', label: 'cv', type: 'number', required: true, default: 0.0 }, { id: 'x', label: 'x', type: 'number', required: true, default: 0.0 }] };

const obl_rad2: NodeTypeDefinition = { id: 'scipy.special.obl_rad2', label: 'Oblate Radial (2nd)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }, { id: 'derivative', label: 'Derivative', type: 'number', required: true }], params: [{ id: 'm', label: 'm', type: 'number', required: true, default: 0 }, { id: 'n', label: 'n', type: 'number', required: true, default: 0 }, { id: 'c', label: 'c', type: 'number', required: true, default: 0.0 }, { id: 'x', label: 'x', type: 'number', required: true, default: 0.0 }] };

const obl_rad2_cv: NodeTypeDefinition = { id: 'scipy.special.obl_rad2_cv', label: 'Oblate Radial CV (2nd)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }, { id: 'derivative', label: 'Derivative', type: 'number', required: true }], params: [{ id: 'm', label: 'm', type: 'number', required: true, default: 0 }, { id: 'n', label: 'n', type: 'number', required: true, default: 0 }, { id: 'c', label: 'c', type: 'number', required: true, default: 0.0 }, { id: 'cv', label: 'cv', type: 'number', required: true, default: 0.0 }, { id: 'x', label: 'x', type: 'number', required: true, default: 0.0 }] };

const special_ortho_group: NodeTypeDefinition = { id: 'scipy.stats.special_ortho_group', label: 'Special Orthogonal Group', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'data', label: 'Data', type: 'number', required: true }, { id: 'shape', label: 'Shape', type: 'number', required: true }], params: [{ id: 'dim', label: 'dim', type: 'number', required: true, default: 3 }, { id: 'size', label: 'size', type: 'number', required: true, default: 1 }] };

const owens_t: NodeTypeDefinition = { id: 'scipy.special.owens_t', label: "Owen's T Function", category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], params: [{ id: 'h', label: 'h', type: 'number', required: true, default: 0.0 }, { id: 'a', label: 'a', type: 'number', required: true, default: 0.0 }] };

export function registerScipyBatchBl() {
  registerNodeType(ncfdtrinc);
  registerNodeType(nctdtr);
  registerNodeType(nctdtridf);
  registerNodeType(nctdtrinc);
  registerNodeType(nctdtrit);
  registerNodeType(ndtr);
  registerNodeType(ndtri);
  registerNodeType(ndtri_exp);
  registerNodeType(nrdtrimn);
  registerNodeType(nrdtrisd);
  registerNodeType(obl_ang1);
  registerNodeType(obl_ang1_cv);
  registerNodeType(obl_cv);
  registerNodeType(obl_cv_seq);
  registerNodeType(obl_rad1);
  registerNodeType(obl_rad1_cv);
  registerNodeType(obl_rad2);
  registerNodeType(obl_rad2_cv);
  registerNodeType(special_ortho_group);
  registerNodeType(owens_t);
}
