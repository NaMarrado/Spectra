from scipy.cluster.hierarchy import optimal_leaf_ordering
import numpy as np

def handler(linkage, distances):
    """
    scipy.cluster.hierarchy.optimal_leaf_ordering - Compute optimal leaf ordering for dendrogram
    Inputs: linkage (matrix-data), distances (matrix-data)
    Returns: linkage_matrix, shape
    """
    Z = np.array(linkage)
    y = np.array(distances)
    result = optimal_leaf_ordering(Z, y)

    return {
        "linkage_matrix": result.tolist(),
        "shape": list(result.shape)
    }
