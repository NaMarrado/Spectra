from scipy.cluster.hierarchy import is_isomorphic
import numpy as np

def handler(labels1, labels2):
    """
    scipy.cluster.hierarchy.is_isomorphic - Check if two cluster labelings are isomorphic
    Inputs: labels1 (matrix-data), labels2 (matrix-data)
    Returns: value (bool)
    """
    T1 = np.array(labels1)
    T2 = np.array(labels2)
    result = is_isomorphic(T1, T2)

    return {
        "value": bool(result)
    }
