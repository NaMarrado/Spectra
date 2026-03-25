from scipy.cluster.hierarchy import centroid
import numpy as np

def handler(data):
    """
    scipy.cluster.hierarchy.centroid - Perform centroid/UPGMC linkage clustering
    Input: data (matrix-data)
    Returns: linkage_matrix, shape
    """
    y = np.array(data)
    result = centroid(y)

    return {
        "linkage_matrix": result.tolist(),
        "shape": list(result.shape)
    }
