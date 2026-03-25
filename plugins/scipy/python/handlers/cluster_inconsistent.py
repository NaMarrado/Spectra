from scipy.cluster.hierarchy import inconsistent
import numpy as np

def handler(linkage, d):
    """
    scipy.cluster.hierarchy.inconsistent - Compute inconsistency matrix for hierarchical clustering
    Input: linkage (matrix-data)
    Params: d (depth, default 2)
    Returns: data, shape
    """
    Z = np.array(linkage)
    result = inconsistent(Z, d=d)

    return {
        "data": result.tolist(),
        "shape": list(result.shape)
    }
