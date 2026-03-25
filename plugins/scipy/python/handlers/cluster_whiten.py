from scipy.cluster.vq import whiten
import numpy as np

def handler(data):
    """
    scipy.cluster.vq.whiten - Normalize features to unit variance
    Input: data (matrix-data)
    Returns: data, shape
    """
    obs = np.array(data)
    result = whiten(obs)

    return {
        "data": result.tolist(),
        "shape": list(result.shape)
    }
