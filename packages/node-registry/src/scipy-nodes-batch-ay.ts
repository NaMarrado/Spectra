import { NodeTypeDefinition } from '@spectra/graph-engine';
import { registerNodeType } from './registry';

const spatialConvexHull: NodeTypeDefinition = { id: 'scipy.spatial.convex_hull', label: 'Convex Hull', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Hull' }], params: [] };

const spatialCorrelationDist: NodeTypeDefinition = { id: 'scipy.spatial.correlation_dist', label: 'Correlation Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [] };

const spatialCosineDist: NodeTypeDefinition = { id: 'scipy.spatial.cosine_dist', label: 'Cosine Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [] };

const spatialDelaunay: NodeTypeDefinition = { id: 'scipy.spatial.delaunay', label: 'Delaunay Triangulation', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Triangulation' }], params: [] };

const spatialDiceDist: NodeTypeDefinition = { id: 'scipy.spatial.dice_dist', label: 'Dice Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [] };

const spatialDirectedHausdorff: NodeTypeDefinition = { id: 'scipy.spatial.directed_hausdorff', label: 'Directed Hausdorff Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Points U', required: true }, { name: 'v', type: 'matrix-data', label: 'Points V', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Distance Data' }], params: [] };

const spatialDistanceMatrix: NodeTypeDefinition = { id: 'scipy.spatial.distance_matrix', label: 'Distance Matrix', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'x', type: 'matrix-data', label: 'Points X', required: true }, { name: 'y', type: 'matrix-data', label: 'Points Y', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Distances' }], params: [{ name: 'metric', type: 'select', label: 'Metric', value: 'euclidean', options: ['euclidean', 'cityblock', 'cosine', 'correlation', 'hamming', 'jaccard', 'chebyshev', 'braycurtis', 'canberra', 'jensenshannon', 'mahalanobis', 'minkowski', 'seuclidean'] }] };

const spatialEuclidean: NodeTypeDefinition = { id: 'scipy.spatial.euclidean', label: 'Euclidean Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [] };

const spatialGeometricSlerp: NodeTypeDefinition = { id: 'scipy.spatial.geometric_slerp', label: 'Geometric SLERP', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'start', type: 'matrix-data', label: 'Start Vector', required: true }, { name: 'end', type: 'matrix-data', label: 'End Vector', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Interpolated Points' }], params: [{ name: 'num_points', type: 'number', label: 'Number of Points', value: 100 }] };

const spatialHalfspaceIntersection: NodeTypeDefinition = { id: 'scipy.spatial.halfspace_intersection', label: 'Halfspace Intersection', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'halfspaces', type: 'matrix-data', label: 'Halfspaces', required: true }, { name: 'interior_point', type: 'matrix-data', label: 'Interior Point', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Intersections' }], params: [] };

const spatialHammingDist: NodeTypeDefinition = { id: 'scipy.spatial.hamming_dist', label: 'Hamming Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [] };

const spatialJaccardDist: NodeTypeDefinition = { id: 'scipy.spatial.jaccard_dist', label: 'Jaccard Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [] };

const spatialJensenshannon: NodeTypeDefinition = { id: 'scipy.spatial.jensenshannon', label: 'Jensen-Shannon Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'p', type: 'matrix-data', label: 'Distribution P', required: true }, { name: 'q', type: 'matrix-data', label: 'Distribution Q', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [] };

const spatialKDTree: NodeTypeDefinition = { id: 'scipy.spatial.kdtree', label: 'KD-Tree Query', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Tree Points', required: true }, { name: 'query_points', type: 'matrix-data', label: 'Query Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Query Results' }], params: [{ name: 'k', type: 'number', label: 'Neighbors', value: 1 }] };

const spatialMahalanobis: NodeTypeDefinition = { id: 'scipy.spatial.mahalanobis', label: 'Mahalanobis Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }, { name: 'VI', type: 'matrix-data', label: 'Inverse Covariance', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [] };

const spatialMinkowskiDist: NodeTypeDefinition = { id: 'scipy.spatial.minkowski_dist', label: 'Minkowski Distance', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [{ name: 'p', type: 'number', label: 'Order', value: 2 }] };

const spatialMinkowskiDistance: NodeTypeDefinition = { id: 'scipy.spatial.minkowski_distance', label: 'Minkowski Distance (Alt)', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance' }], params: [{ name: 'p', type: 'number', label: 'Order', value: 2 }] };

const spatialMinkowskiDistanceP: NodeTypeDefinition = { id: 'scipy.spatial.minkowski_distance_p', label: 'Minkowski Distance Power', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'u', type: 'matrix-data', label: 'Vector U', required: true }, { name: 'v', type: 'matrix-data', label: 'Vector V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance Power' }], params: [{ name: 'p', type: 'number', label: 'Order', value: 2 }] };

const spatialPdist: NodeTypeDefinition = { id: 'scipy.spatial.pdist', label: 'Pairwise Distances', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Points', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Distances' }], params: [{ name: 'metric', type: 'select', label: 'Metric', value: 'euclidean', options: ['euclidean', 'cityblock', 'cosine', 'correlation', 'hamming', 'jaccard', 'chebyshev', 'braycurtis', 'canberra', 'jensenshannon', 'mahalanobis', 'minkowski', 'seuclidean'] }] };

const spatialProcrustes: NodeTypeDefinition = { id: 'scipy.spatial.procrustes', label: 'Procrustes Analysis', category: 'analysis', tags: ['scipy'], inputs: [{ name: 'data1', type: 'matrix-data', label: 'Data 1', required: true }, { name: 'data2', type: 'matrix-data', label: 'Data 2', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Transformed Data' }], params: [] };

export function registerScipyBatchAy() {
  registerNodeType(spatialConvexHull);
  registerNodeType(spatialCorrelationDist);
  registerNodeType(spatialCosineDist);
  registerNodeType(spatialDelaunay);
  registerNodeType(spatialDiceDist);
  registerNodeType(spatialDirectedHausdorff);
  registerNodeType(spatialDistanceMatrix);
  registerNodeType(spatialEuclidean);
  registerNodeType(spatialGeometricSlerp);
  registerNodeType(spatialHalfspaceIntersection);
  registerNodeType(spatialHammingDist);
  registerNodeType(spatialJaccardDist);
  registerNodeType(spatialJensenshannon);
  registerNodeType(spatialKDTree);
  registerNodeType(spatialMahalanobis);
  registerNodeType(spatialMinkowskiDist);
  registerNodeType(spatialMinkowskiDistance);
  registerNodeType(spatialMinkowskiDistanceP);
  registerNodeType(spatialPdist);
  registerNodeType(spatialProcrustes);
}
