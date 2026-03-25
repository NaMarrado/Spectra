from scipy.cluster.hierarchy import average
import numpy as np

def handler(data):
    """
    scipy.cluster.hierarchy.average - Perform average/UPGMA linkage clustering
    Input: data (matrix-data)
    Returns: linkage_matrix, shape
    """
    y = np.array(data)
    result = average(y)

    return {
        "linkage_matrix": result.tolist(),
        "shape": list(result.shape)
    }
