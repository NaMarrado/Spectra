from scipy.cluster.hierarchy import linkage
import numpy as np

def handler(data, method, metric):
    """
    scipy.cluster.hierarchy.linkage - Perform hierarchical clustering linkage
    Input: data (matrix-data)
    Params: method (single|complete|average|weighted|centroid|median|ward), metric (euclidean|cityblock|cosine)
    Returns: linkage_matrix, shape
    """
    y = np.array(data)
    result = linkage(y, method=method, metric=metric)

    return {
        "linkage_matrix": result.tolist(),
        "shape": list(result.shape)
    }
