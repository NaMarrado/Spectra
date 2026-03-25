from scipy.cluster.hierarchy import maxdists
import numpy as np

def handler(linkage):
    """
    scipy.cluster.hierarchy.maxdists - Extract distance thresholds from hierarchical clustering
    Input: linkage (matrix-data)
    Returns: distances
    """
    Z = np.array(linkage)
    result = maxdists(Z)

    return {
        "distances": result.tolist()
    }
