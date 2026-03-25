from scipy.cluster.hierarchy import is_valid_im
import numpy as np

def handler(data):
    """
    scipy.cluster.hierarchy.is_valid_im - Check if inconsistency matrix is valid
    Input: data (matrix-data)
    Returns: value (bool)
    """
    R = np.array(data)
    result = is_valid_im(R)

    return {
        "value": bool(result)
    }
