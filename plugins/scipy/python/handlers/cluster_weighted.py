from scipy.cluster.hierarchy import weighted
import numpy as np

def handler(data):
    """
    scipy.cluster.hierarchy.weighted - Perform weighted/WPGMA linkage clustering
    Input: data (matrix-data)
    Returns: linkage_matrix, shape
    """
    y = np.array(data)
    result = weighted(y)

    return {
        "linkage_matrix": result.tolist(),
        "shape": list(result.shape)
    }
