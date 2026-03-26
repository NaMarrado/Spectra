import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const spatialRigidTransform: NodeTypeDefinition = { id: 'scipy.spatial-rigid-transform', name: 'Rigid Transform', category: 'spatial', icon: '↯', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Transform Matrix', required: false }], params: [{ name: 'rotation_json', label: 'Rotation Matrix', type: 'text', default: '[[1, 0, 0], [0, 1, 0], [0, 0, 1]]' }, { name: 'translation_json', label: 'Translation Vector', type: 'text', default: '[0, 0, 0]' }], python_handler: 'spatial_rigid_transform', tags: ['mathematics'] }

const spatialRogerstanimoto: NodeTypeDefinition = { id: 'scipy.spatial-rogerstanimoto', name: 'Rogers-Tanimoto Distance', category: 'spatial', icon: 'd', inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_rogerstanimoto', tags: ['mathematics'] }

const spatialRotation: NodeTypeDefinition = { id: 'scipy.spatial-rotation', name: 'Rotation', category: 'spatial', icon: '↯', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Rotation Result', required: false }], params: [{ name: 'angles_json', label: 'Angles (rad)', type: 'text', default: '[0, 0, 0]' }, { name: 'seq', label: 'Sequence', type: 'text', default: 'xyz' }], python_handler: 'spatial_rotation', tags: ['mathematics'] }

const spatialRotationSpline: NodeTypeDefinition = { id: 'scipy.spatial-rotation-spline', name: 'Rotation Spline', category: 'interpolation', icon: '∿', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Rotation Matrices', required: false }], params: [{ name: 'key_times_json', label: 'Key Times', type: 'text', default: '[0, 1]' }, { name: 'key_angles_json', label: 'Key Angles (rad)', type: 'text', default: '[[0, 0, 0], [1, 1, 1]]' }, { name: 'num_points', label: 'Output Points', type: 'number', default: 100 }], python_handler: 'spatial_rotation_spline', tags: ['mathematics'] }

const spatialRussellrao: NodeTypeDefinition = { id: 'scipy.spatial-russellrao', name: 'Russell-Rao Distance', category: 'spatial', icon: 'd', inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_russellrao', tags: ['mathematics'] }

const spatialSeuclidean: NodeTypeDefinition = { id: 'scipy.spatial-seuclidean', name: 'Standardized Euclidean Distance', category: 'spatial', icon: 'd', inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }, { name: 'V', type: 'matrix-data', label: 'Variance', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_seuclidean', tags: ['mathematics'] }

const spatialSlerp: NodeTypeDefinition = { id: 'scipy.spatial-slerp', name: 'Spherical Linear Interpolation', category: 'interpolation', icon: '∿', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Rotation Matrices', required: false }], params: [{ name: 'key_times_json', label: 'Key Times', type: 'text', default: '[0, 1]' }, { name: 'key_angles_json', label: 'Key Angles (rad)', type: 'text', default: '[[0, 0, 0], [1, 1, 1]]' }, { name: 'num_points', label: 'Output Points', type: 'number', default: 100 }], python_handler: 'spatial_slerp', tags: ['mathematics'] }

const spatialSokalsneath: NodeTypeDefinition = { id: 'scipy.spatial-sokalsneath', name: 'Sokals-Sneath Distance', category: 'spatial', icon: 'd', inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_sokalsneath', tags: ['mathematics'] }

const spatialSphericalVoronoi: NodeTypeDefinition = { id: 'scipy.spatial-spherical-voronoi', name: 'Spherical Voronoi', category: 'spatial', icon: '⊙', inputs: [{ name: 'data', type: 'matrix-data', label: 'Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Voronoi Result', required: false }], params: [], python_handler: 'spatial_spherical_voronoi', tags: ['mathematics'] }

const spatialSquareform: NodeTypeDefinition = { id: 'scipy.spatial-squareform', name: 'Squareform Distance', category: 'spatial', icon: '⊡', inputs: [{ name: 'data', type: 'matrix-data', label: 'Distance Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Condensed/Square Form', required: false }], params: [], python_handler: 'spatial_squareform', tags: ['mathematics'] }

const spatialTsearch: NodeTypeDefinition = { id: 'scipy.spatial-tsearch', name: 'Triangulation Search', category: 'spatial', icon: '⊙', inputs: [{ name: 'triangulation_simplices', type: 'matrix-data', label: 'Simplices', required: true }, { name: 'points', type: 'matrix-data', label: 'Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Simplex Indices', required: false }], params: [], python_handler: 'spatial_tsearch', tags: ['mathematics'] }

const spatialVoronoi: NodeTypeDefinition = { id: 'scipy.spatial-voronoi', name: 'Voronoi Diagram', category: 'spatial', icon: '⊙', inputs: [{ name: 'data', type: 'matrix-data', label: 'Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Voronoi Result', required: false }], params: [], python_handler: 'spatial_voronoi', tags: ['mathematics'] }

const spatialYuleDist: NodeTypeDefinition = { id: 'scipy.spatial-yule-distance', name: 'Yule Distance', category: 'spatial', icon: 'd', inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_yule_dist', tags: ['mathematics'] }

const spearmanr: NodeTypeDefinition = { id: 'scipy.spearman-correlation', name: 'Spearman Correlation', category: 'statistics', icon: '∑', inputs: [{ name: 'x', type: 'matrix-data', label: 'X Data', required: true }, { name: 'y', type: 'matrix-data', label: 'Y Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Correlation Result', required: false }], params: [], python_handler: 'spearmanr', tags: ['mathematics'] }

const specialAgm: NodeTypeDefinition = { id: 'scipy.special-agm', name: 'Arithmetic-Geometric Mean', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'AGM Result', required: false }], params: [{ name: 'a', label: 'A', type: 'number', default: 1.0 }, { name: 'b', label: 'B', type: 'number', default: 1.0 }], python_handler: 'special_agm', tags: ['mathematics'] }

const specialAiZeros: NodeTypeDefinition = { id: 'scipy.special-ai-zeros', name: 'Airy AI Zeros', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Number of Zeros', type: 'number', default: 10 }], python_handler: 'special_ai_zeros', tags: ['mathematics'] }

const specialAiryFull: NodeTypeDefinition = { id: 'scipy.special-airy-full', name: 'Airy Functions', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Airy Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_airy_full', tags: ['mathematics'] }

const specialAirye: NodeTypeDefinition = { id: 'scipy.special-airye', name: 'Airy Functions (Exponential)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Airy Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_airye', tags: ['mathematics'] }

const specialAssocLaguerrePoly: NodeTypeDefinition = { id: 'scipy.special-assoc-laguerre-poly', name: 'Associated Laguerre Polynomial', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Polynomial', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }, { name: 'm', label: 'Parameter', type: 'number', default: 0.0 }], python_handler: 'special_assoc_laguerre_poly', tags: ['mathematics'] }

export function registerScipyBatchAz() {
  registerNodeType(spatialRigidTransform)
  registerNodeType(spatialRogerstanimoto)
  registerNodeType(spatialRotation)
  registerNodeType(spatialRotationSpline)
  registerNodeType(spatialRussellrao)
  registerNodeType(spatialSeuclidean)
  registerNodeType(spatialSlerp)
  registerNodeType(spatialSokalsneath)
  registerNodeType(spatialSphericalVoronoi)
  registerNodeType(spatialSquareform)
  registerNodeType(spatialTsearch)
  registerNodeType(spatialVoronoi)
  registerNodeType(spatialYuleDist)
  registerNodeType(spearmanr)
  registerNodeType(specialAgm)
  registerNodeType(specialAiZeros)
  registerNodeType(specialAiryFull)
  registerNodeType(specialAirye)
  registerNodeType(specialAssocLaguerrePoly)
}
