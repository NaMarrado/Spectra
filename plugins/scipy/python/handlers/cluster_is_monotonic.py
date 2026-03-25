from scipy.cluster.hierarchy import is_monotonic
import numpy as np

def handler(linkage):
    """
    scipy.cluster.hierarchy.is_monotonic - Check if hierarchical clustering linkage is monotonic
    Input: linkage (matrix-data)
    Returns: value (bool)
    """
    Z = np.array(linkage)
    result = is_monotonic(Z)

    return {
        "value": bool(result)
    }
