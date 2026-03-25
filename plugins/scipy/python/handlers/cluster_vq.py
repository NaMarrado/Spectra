from scipy.cluster.vq import vq
import numpy as np

def handler(data, codebook):
    """
    scipy.cluster.vq.vq - Vector quantization: assign data to nearest codebook entry
    Inputs: data (matrix-data), codebook (matrix-data)
    Returns: labels, distances
    """
    obs = np.array(data)
    code_book = np.array(codebook)
    labels, distances = vq(obs, code_book)

    return {
        "labels": labels.tolist(),
        "distances": distances.tolist()
    }
