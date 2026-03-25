import { NodeTypeDefinition } from '../types';

const sphHarmY: NodeTypeDefinition = { id: 'scipy.special.sph_harm_y', label: 'Spherical Harmonics Y', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'l', label: 'l', type: 'number', required: true }, { id: 'm', label: 'm', type: 'number', required: true }, { id: 'theta', label: 'theta', type: 'number', required: true }, { id: 'phi', label: 'phi', type: 'number', required: true }] };

const sphHarmYAll: NodeTypeDefinition = { id: 'scipy.special.sph_harm_y_all', label: 'Spherical Harmonics Y All', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'l', label: 'l', type: 'number', required: true }, { id: 'theta', label: 'theta', type: 'number', required: true }, { id: 'phi', label: 'phi', type: 'number', required: true }] };

const sphLegendreP: NodeTypeDefinition = { id: 'scipy.special.sph_legendre_p', label: 'Spherical Legendre P', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'n', type: 'number', required: true }, { id: 'm', label: 'm', type: 'number', required: true }, { id: 'theta', label: 'theta', type: 'number', required: true }] };

const sphLeggendrePAll: NodeTypeDefinition = { id: 'scipy.special.sph_legendre_p_all', label: 'Spherical Legendre P All', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'n', type: 'number', required: true }, { id: 'theta', label: 'theta', type: 'number', required: true }] };

const sphericalIn: NodeTypeDefinition = { id: 'scipy.special.spherical_in', label: 'Spherical In', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'n', type: 'number', required: false }, { id: 'z', label: 'z', type: 'number', required: false }] };

const sphericalJn: NodeTypeDefinition = { id: 'scipy.special.spherical_jn', label: 'Spherical Jn', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'n', type: 'number', required: false }, { id: 'z', label: 'z', type: 'number', required: false }] };

const sphericalKn: NodeTypeDefinition = { id: 'scipy.special.spherical_kn', label: 'Spherical Kn', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'n', type: 'number', required: false }, { id: 'z', label: 'z', type: 'number', required: false }] };

const sphericalYn: NodeTypeDefinition = { id: 'scipy.special.spherical_yn', label: 'Spherical Yn', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'n', type: 'number', required: false }, { id: 'z', label: 'z', type: 'number', required: false }] };

const stdtr: NodeTypeDefinition = { id: 'scipy.special.stdtr', label: 'Student t CDF', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'df', label: 'degrees of freedom', type: 'number', required: false }, { id: 't', label: 't', type: 'number', required: false }] };

const stdtridf: NodeTypeDefinition = { id: 'scipy.special.stdtridf', label: 'Student t DF Inverse', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'p', label: 'p', type: 'number', required: false }, { id: 't', label: 't', type: 'number', required: false }] };

const stdtrit: NodeTypeDefinition = { id: 'scipy.special.stdtrit', label: 'Student t t Inverse', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'df', label: 'degrees of freedom', type: 'number', required: false }, { id: 'p', label: 'p', type: 'number', required: false }] };

const stirling2: NodeTypeDefinition = { id: 'scipy.special.stirling2', label: 'Stirling Numbers of Second Kind', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'N', label: 'N', type: 'number', required: false }, { id: 'K', label: 'K', type: 'number', required: false }] };

const struve: NodeTypeDefinition = { id: 'scipy.special.struve', label: 'Struve H Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'v', label: 'v', type: 'number', required: false }, { id: 'x', label: 'x', type: 'number', required: false }] };

const tandg: NodeTypeDefinition = { id: 'scipy.special.tandg', label: 'Tan in Degrees', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'x', type: 'number', required: false }] };

const tklmbda: NodeTypeDefinition = { id: 'scipy.special.tklmbda', label: 'Tukey Lambda', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'x', type: 'number', required: false }, { id: 'lam', label: 'lambda', type: 'number', required: false }] };

const voigtProfile: NodeTypeDefinition = { id: 'scipy.special.voigt_profile', label: 'Voigt Profile', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'x', type: 'number', required: false }, { id: 'sigma', label: 'sigma', type: 'number', required: false }, { id: 'gamma', label: 'gamma', type: 'number', required: false }] };

const wofz: NodeTypeDefinition = { id: 'scipy.special.wofz', label: 'Faddeeva Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'z', label: 'z (complex)', type: 'text', required: false }] };

const wrightBessel: NodeTypeDefinition = { id: 'scipy.special.wright_bessel', label: 'Wright Bessel Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'a', label: 'a', type: 'number', required: false }, { id: 'b', label: 'b', type: 'number', required: false }, { id: 'x', label: 'x', type: 'number', required: false }] };

const wrightomega: NodeTypeDefinition = { id: 'scipy.special.wrightomega', label: 'Wright Omega Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'z', label: 'z (complex)', type: 'text', required: false }] };

const xlog1py: NodeTypeDefinition = { id: 'scipy.special.xlog1py', label: 'x*log(1+y)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'x', type: 'number', required: false }, { id: 'y', label: 'y', type: 'number', required: false }] };

export function registerScipyBatchBo() {
  [sphHarmY, sphHarmYAll, sphLegendreP, sphLeggendrePAll, sphericalIn, sphericalJn, sphericalKn, sphericalYn, stdtr, stdtridf, stdtrit, stirling2, struve, tandg, tklmbda, voigtProfile, wofz, wrightBessel, wrightomega, xlog1py].forEach(registerNodeType);
}
