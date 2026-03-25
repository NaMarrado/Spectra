from scipy.cluster.hierarchy import cophenet
from scipy.spatial.distance import pdist
import numpy as np

def handler(linkage):
    """
    scipy.cluster.hierarchy.cophenet - Compute cophenetic correlation coefficient
    Input: linkage (matrix-data)
    Returns: cophenet_distances, correlation
    """
    Z = np.array(linkage)
    c, coph_dists = cophenet(Z)

    return {
        "cophenet_distances": coph_dists.tolist(),
        "correlation": float(c)
    }
