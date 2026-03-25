from scipy.cluster.hierarchy import is_valid_linkage
import numpy as np

def handler(linkage):
    """
    scipy.cluster.hierarchy.is_valid_linkage - Check if linkage matrix is valid
    Input: linkage (matrix-data)
    Returns: value (bool)
    """
    Z = np.array(linkage)
    result = is_valid_linkage(Z)

    return {
        "value": bool(result)
    }
