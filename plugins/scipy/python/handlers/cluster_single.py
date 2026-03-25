from scipy.cluster.hierarchy import single
import numpy as np

def handler(data):
    """
    scipy.cluster.hierarchy.single - Perform single/nearest-neighbor linkage clustering
    Input: data (matrix-data)
    Returns: linkage_matrix, shape
    """
    y = np.array(data)
    result = single(y)

    return {
        "linkage_matrix": result.tolist(),
        "shape": list(result.shape)
    }
