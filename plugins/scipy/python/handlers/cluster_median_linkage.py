from scipy.cluster.hierarchy import median
import numpy as np

def handler(data):
    """
    scipy.cluster.hierarchy.median - Perform median/WPGMC linkage clustering
    Input: data (matrix-data)
    Returns: linkage_matrix, shape
    """
    y = np.array(data)
    result = median(y)

    return {
        "linkage_matrix": result.tolist(),
        "shape": list(result.shape)
    }
