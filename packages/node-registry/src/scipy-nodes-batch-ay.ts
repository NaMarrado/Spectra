import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const spatialConvexHull: NodeTypeDefinition = { id: 'scipy.convex-hull', name: 'Convex Hull', category: 'spatial', icon: 'C', inputs: [{ name: 'points', type: 'matrix-data', label: 'Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Hull', required: false }], params: [], python_handler: 'spatial_convex_hull', tags: ['mathematics'] }

const spatialCorrelationDist: NodeTypeDefinition = { id: 'scipy.correlation-dist', name: 'Correlation Distance', category: 'spatial', icon: 'r', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_correlation_dist', tags: ['mathematics'] }

const spatialCosineDist: NodeTypeDefinition = { id: 'scipy.cosine-dist', name: 'Cosine Distance', category: 'spatial', icon: 'c', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_cosine_dist', tags: ['mathematics'] }

const spatialDelaunay: NodeTypeDefinition = { id: 'scipy.delaunay', name: 'Delaunay Triangulation', category: 'spatial', icon: 'D', inputs: [{ name: 'points', type: 'matrix-data', label: 'Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Simplices', required: false }], params: [], python_handler: 'spatial_delaunay', tags: ['mathematics'] }

const spatialDiceDist: NodeTypeDefinition = { id: 'scipy.dice-dist', name: 'Dice Distance', category: 'spatial', icon: 'D', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_dice_dist', tags: ['mathematics'] }

const spatialDirectedHausdorff: NodeTypeDefinition = { id: 'scipy.directed-hausdorff', name: 'Directed Hausdorff', category: 'spatial', icon: 'H', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_directed_hausdorff', tags: ['mathematics'] }

const spatialDistanceMatrix: NodeTypeDefinition = { id: 'scipy.distance-matrix', name: 'Distance Matrix', category: 'spatial', icon: 'D', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Distances', required: false }], params: [], python_handler: 'spatial_distance_matrix', tags: ['mathematics'] }

const spatialEuclidean: NodeTypeDefinition = { id: 'scipy.euclidean', name: 'Euclidean Distance', category: 'spatial', icon: 'E', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_euclidean', tags: ['mathematics'] }

const spatialGeometricSlerp: NodeTypeDefinition = { id: 'scipy.geometric-slerp', name: 'Geometric SLERP', category: 'spatial', icon: 'S', inputs: [{ name: 'start', type: 'matrix-data', label: 'Start', required: true }, { name: 'end', type: 'matrix-data', label: 'End', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Interpolated', required: false }], params: [{ name: 'num_points', label: 'Points', type: 'number', default: 100 }], python_handler: 'spatial_geometric_slerp', tags: ['mathematics'] }

const spatialHalfspaceIntersection: NodeTypeDefinition = { id: 'scipy.halfspace-intersection', name: 'Halfspace Intersection', category: 'spatial', icon: 'H', inputs: [{ name: 'halfspaces', type: 'matrix-data', label: 'Halfspaces', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Vertices', required: false }], params: [], python_handler: 'spatial_halfspace_intersection', tags: ['mathematics'] }

const spatialHammingDist: NodeTypeDefinition = { id: 'scipy.hamming-dist', name: 'Hamming Distance', category: 'spatial', icon: 'H', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_hamming_dist', tags: ['mathematics'] }

const spatialJaccardDist: NodeTypeDefinition = { id: 'scipy.jaccard-dist', name: 'Jaccard Distance', category: 'spatial', icon: 'J', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_jaccard_dist', tags: ['mathematics'] }

const spatialJensenshannon: NodeTypeDefinition = { id: 'scipy.jensenshannon', name: 'Jensen-Shannon Divergence', category: 'spatial', icon: 'J', inputs: [{ name: 'p', type: 'matrix-data', label: 'p', required: true }, { name: 'q', type: 'matrix-data', label: 'q', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_jensenshannon', tags: ['mathematics'] }

const spatialKDTree: NodeTypeDefinition = { id: 'scipy.kdtree', name: 'KD-Tree Query', category: 'spatial', icon: 'K', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'query_points', type: 'matrix-data', label: 'Query', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Distances & Indices', required: false }], params: [{ name: 'k', label: 'k Neighbors', type: 'number', default: 1 }], python_handler: 'spatial_kdtree', tags: ['mathematics'] }

const spatialMahalanobis: NodeTypeDefinition = { id: 'scipy.mahalanobis', name: 'Mahalanobis Distance', category: 'spatial', icon: 'M', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }, { name: 'VI', type: 'matrix-data', label: 'Inv Cov', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'spatial_mahalanobis', tags: ['mathematics'] }

const spatialMinkowskiDist: NodeTypeDefinition = { id: 'scipy.minkowski-dist', name: 'Minkowski Distance', category: 'spatial', icon: 'M', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 2 }], python_handler: 'spatial_minkowski_dist', tags: ['mathematics'] }

const spatialMinkowskiDistance: NodeTypeDefinition = { id: 'scipy.minkowski-distance', name: 'Minkowski Distance (Alt)', category: 'spatial', icon: 'M', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 2 }], python_handler: 'spatial_minkowski_distance', tags: ['mathematics'] }

const spatialMinkowskiDistanceP: NodeTypeDefinition = { id: 'scipy.minkowski-distance-p', name: 'Minkowski Distance Power', category: 'spatial', icon: 'M', inputs: [{ name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance^p', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 2 }], python_handler: 'spatial_minkowski_distance_p', tags: ['mathematics'] }

const spatialPdist: NodeTypeDefinition = { id: 'scipy.pdist', name: 'Pairwise Distances', category: 'spatial', icon: 'P', inputs: [{ name: 'data', type: 'matrix-data', label: 'Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Distances', required: false }], params: [{ name: 'metric', label: 'Metric', type: 'select', default: 'euclidean', options: [{ label: 'Euclidean', value: 'euclidean' }, { label: 'Cityblock', value: 'cityblock' }, { label: 'Cosine', value: 'cosine' }, { label: 'Correlation', value: 'correlation' }, { label: 'Chebyshev', value: 'chebyshev' }, { label: 'Minkowski', value: 'minkowski' }] }], python_handler: 'spatial_pdist', tags: ['mathematics'] }

const spatialProcrustes: NodeTypeDefinition = { id: 'scipy.procrustes', name: 'Procrustes Analysis', category: 'spatial', icon: 'P', inputs: [{ name: 'data1', type: 'matrix-data', label: 'Data 1', required: true }, { name: 'data2', type: 'matrix-data', label: 'Data 2', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Transformed', required: false }], params: [], python_handler: 'spatial_procrustes', tags: ['mathematics'] }

export function registerScipyBatchAy() {
  registerNodeType(spatialConvexHull)
  registerNodeType(spatialCorrelationDist)
  registerNodeType(spatialCosineDist)
  registerNodeType(spatialDelaunay)
  registerNodeType(spatialDiceDist)
  registerNodeType(spatialDirectedHausdorff)
  registerNodeType(spatialDistanceMatrix)
  registerNodeType(spatialEuclidean)
  registerNodeType(spatialGeometricSlerp)
  registerNodeType(spatialHalfspaceIntersection)
  registerNodeType(spatialHammingDist)
  registerNodeType(spatialJaccardDist)
  registerNodeType(spatialJensenshannon)
  registerNodeType(spatialKDTree)
  registerNodeType(spatialMahalanobis)
  registerNodeType(spatialMinkowskiDist)
  registerNodeType(spatialMinkowskiDistance)
  registerNodeType(spatialMinkowskiDistanceP)
  registerNodeType(spatialPdist)
  registerNodeType(spatialProcrustes)
}
