from scipy.cluster.hierarchy import complete
import numpy as np

def handler(data):
    """
    scipy.cluster.hierarchy.complete - Perform complete/farthest-neighbor linkage clustering
    Input: data (matrix-data)
    Returns: linkage_matrix, shape
    """
    y = np.array(data)
    result = complete(y)

    return {
        "linkage_matrix": result.tolist(),
        "shape": list(result.shape)
    }
