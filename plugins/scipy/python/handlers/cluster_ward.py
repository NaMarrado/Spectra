from scipy.cluster.hierarchy import ward
import numpy as np

def handler(data):
    """
    scipy.cluster.hierarchy.ward - Perform Ward linkage clustering (variance minimization)
    Input: data (matrix-data)
    Returns: linkage_matrix, shape
    """
    y = np.array(data)
    result = ward(y)

    return {
        "linkage_matrix": result.tolist(),
        "shape": list(result.shape)
    }
