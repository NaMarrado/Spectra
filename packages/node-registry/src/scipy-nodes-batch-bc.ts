import { registerNodeType } from './index';
import type { NodeTypeDefinition } from '@spectra/graph-engine';

const chndtrinc: NodeTypeDefinition = { id: 'special_chndtrinc', label: 'chndtrinc', category: 'utility', description: 'Non-central chi squared quantile', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { x: { type: 'number', label: 'x', required: false, defaultValue: 2.0 }, df: { type: 'number', label: 'df', required: false, defaultValue: 5.0 }, p: { type: 'number', label: 'p', required: false, defaultValue: 0.5 } }, tags: ['scipy', 'numpy'] };

const chndtrix: NodeTypeDefinition = { id: 'special_chndtrix', label: 'chndtrix', category: 'utility', description: 'Non-central chi squared random variable', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { p: { type: 'number', label: 'p', required: false, defaultValue: 0.5 }, df: { type: 'number', label: 'df', required: false, defaultValue: 5.0 }, nc: { type: 'number', label: 'nc', required: false, defaultValue: 1.0 } }, tags: ['scipy', 'numpy'] };

const comb: NodeTypeDefinition = { id: 'special_comb', label: 'comb', category: 'utility', description: 'Binomial coefficient', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { N: { type: 'number', label: 'N', required: false, defaultValue: 10 }, k: { type: 'number', label: 'k', required: false, defaultValue: 3 }, exact: { type: 'select', label: 'exact', required: false, defaultValue: 'false', options: [{ label: 'false', value: 'false' }, { label: 'true', value: 'true' }] } }, tags: ['scipy', 'numpy'] };

const cosdg: NodeTypeDefinition = { id: 'special_cosdg', label: 'cosdg', category: 'utility', description: 'Cosine of angle in degrees', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { x: { type: 'number', label: 'x', required: false, defaultValue: 0.0 } }, tags: ['scipy', 'numpy'] };

const cosm1: NodeTypeDefinition = { id: 'special_cosm1', label: 'cosm1', category: 'utility', description: 'cos(x) - 1', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { x: { type: 'number', label: 'x', required: false, defaultValue: 0.0 } }, tags: ['scipy', 'numpy'] };

const cotdg: NodeTypeDefinition = { id: 'special_cotdg', label: 'cotdg', category: 'utility', description: 'Cotangent of angle in degrees', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { x: { type: 'number', label: 'x', required: false, defaultValue: 45.0 } }, tags: ['scipy', 'numpy'] };

const dawsn: NodeTypeDefinition = { id: 'special_dawsn', label: 'dawsn', category: 'utility', description: 'Dawson integral', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { x: { type: 'number', label: 'x', required: false, defaultValue: 0.0 } }, tags: ['scipy', 'numpy'] };

const digamma: NodeTypeDefinition = { id: 'special_digamma', label: 'digamma', category: 'utility', description: 'Digamma function (derivative of logarithm of Gamma)', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { z: { type: 'number', label: 'z', required: false, defaultValue: 1.0 } }, tags: ['scipy', 'numpy'] };

const diric: NodeTypeDefinition = { id: 'special_diric', label: 'diric', category: 'utility', description: 'Dirichlet kernel', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { x: { type: 'number', label: 'x', required: false, defaultValue: 0.0 }, n: { type: 'number', label: 'n', required: false, defaultValue: 1 } }, tags: ['scipy', 'numpy'] };

const ellip_harm: NodeTypeDefinition = { id: 'special_ellip_harm', label: 'ellip_harm', category: 'utility', description: 'Ellipsoidal harmonic function', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { h2: { type: 'number', label: 'h2', required: false, defaultValue: 0.5 }, k2: { type: 'number', label: 'k2', required: false, defaultValue: 0.5 }, n: { type: 'number', label: 'n', required: false, defaultValue: 1 }, p: { type: 'number', label: 'p', required: false, defaultValue: 1 }, s: { type: 'number', label: 's', required: false, defaultValue: 0 } }, tags: ['scipy', 'numpy'] };

const ellip_harm_2: NodeTypeDefinition = { id: 'special_ellip_harm_2', label: 'ellip_harm_2', category: 'utility', description: 'Second kind ellipsoidal harmonic function', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { h2: { type: 'number', label: 'h2', required: false, defaultValue: 0.5 }, k2: { type: 'number', label: 'k2', required: false, defaultValue: 0.5 }, n: { type: 'number', label: 'n', required: false, defaultValue: 1 }, p: { type: 'number', label: 'p', required: false, defaultValue: 1 }, s: { type: 'number', label: 's', required: false, defaultValue: 0 } }, tags: ['scipy', 'numpy'] };

const ellip_normal: NodeTypeDefinition = { id: 'special_ellip_normal', label: 'ellip_normal', category: 'utility', description: 'Ellipsoidal harmonic normalization constant', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { m1: { type: 'number', label: 'm1', required: false, defaultValue: 1 }, m2: { type: 'number', label: 'm2', required: false, defaultValue: 1 }, m3: { type: 'number', label: 'm3', required: false, defaultValue: 1 }, q: { type: 'number', label: 'q', required: false, defaultValue: 0.5 } }, tags: ['scipy', 'numpy'] };

const ellipe: NodeTypeDefinition = { id: 'special_ellipe', label: 'ellipe', category: 'utility', description: 'Complete elliptic integral of the second kind', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { m: { type: 'number', label: 'm', required: false, defaultValue: 0.5 } }, tags: ['scipy', 'numpy'] };

const ellipeinc: NodeTypeDefinition = { id: 'special_ellipeinc', label: 'ellipeinc', category: 'utility', description: 'Incomplete elliptic integral of the second kind', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { phi: { type: 'number', label: 'phi', required: false, defaultValue: 0.5 }, m: { type: 'number', label: 'm', required: false, defaultValue: 0.5 } }, tags: ['scipy', 'numpy'] };

const ellipj: NodeTypeDefinition = { id: 'special_ellipj', label: 'ellipj', category: 'utility', description: 'Jacobi elliptic functions', inputs: [], outputs: [{ name: 'sn', type: 'number', label: 'sn' }, { name: 'cn', type: 'number', label: 'cn' }, { name: 'dn', type: 'number', label: 'dn' }, { name: 'ph', type: 'number', label: 'ph' }], properties: { u: { type: 'number', label: 'u', required: false, defaultValue: 0.5 }, m: { type: 'number', label: 'm', required: false, defaultValue: 0.5 } }, tags: ['scipy', 'numpy'] };

const ellipk: NodeTypeDefinition = { id: 'special_ellipk', label: 'ellipk', category: 'utility', description: 'Complete elliptic integral of the first kind', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { m: { type: 'number', label: 'm', required: false, defaultValue: 0.5 } }, tags: ['scipy', 'numpy'] };

const ellipkinc: NodeTypeDefinition = { id: 'special_ellipkinc', label: 'ellipkinc', category: 'utility', description: 'Incomplete elliptic integral of the first kind', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { phi: { type: 'number', label: 'phi', required: false, defaultValue: 0.5 }, m: { type: 'number', label: 'm', required: false, defaultValue: 0.5 } }, tags: ['scipy', 'numpy'] };

const ellipkm1: NodeTypeDefinition = { id: 'special_ellipkm1', label: 'ellipkm1', category: 'utility', description: 'Complete elliptic integral of the first kind minus 1', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { p: { type: 'number', label: 'p', required: false, defaultValue: 0.5 } }, tags: ['scipy', 'numpy'] };

const elliprc: NodeTypeDefinition = { id: 'special_elliprc', label: 'elliprc', category: 'utility', description: 'Degenerate elliptic integral of the first kind', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { x: { type: 'number', label: 'x', required: false, defaultValue: 0.5 }, y: { type: 'number', label: 'y', required: false, defaultValue: 1.0 } }, tags: ['scipy', 'numpy'] };

const elliprd: NodeTypeDefinition = { id: 'special_elliprd', label: 'elliprd', category: 'utility', description: 'Symmetric elliptic integral of the third kind', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'result' }], properties: { x: { type: 'number', label: 'x', required: false, defaultValue: 0.5 }, y: { type: 'number', label: 'y', required: false, defaultValue: 1.0 }, z: { type: 'number', label: 'z', required: false, defaultValue: 2.0 } }, tags: ['scipy', 'numpy'] };

export function registerScipyBatchBc() {
  registerNodeType(chndtrinc);
  registerNodeType(chndtrix);
  registerNodeType(comb);
  registerNodeType(cosdg);
  registerNodeType(cosm1);
  registerNodeType(cotdg);
  registerNodeType(dawsn);
  registerNodeType(digamma);
  registerNodeType(diric);
  registerNodeType(ellip_harm);
  registerNodeType(ellip_harm_2);
  registerNodeType(ellip_normal);
  registerNodeType(ellipe);
  registerNodeType(ellipeinc);
  registerNodeType(ellipj);
  registerNodeType(ellipk);
  registerNodeType(ellipkinc);
  registerNodeType(ellipkm1);
  registerNodeType(elliprc);
  registerNodeType(elliprd);
}
