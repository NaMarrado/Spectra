from scipy.cluster.hierarchy import fcluster
import numpy as np

def handler(linkage, t, criterion):
    """
    scipy.cluster.hierarchy.fcluster - Form flat clusters from hierarchical linkage
    Input: linkage (matrix-data)
    Params: t (threshold), criterion (maxclust|distance|inconsistent|monocrit)
    Returns: labels
    """
    Z = np.array(linkage)
    labels = fcluster(Z, t, criterion=criterion)

    return {
        "labels": labels.tolist()
    }
