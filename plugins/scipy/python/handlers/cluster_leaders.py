from scipy.cluster.hierarchy import leaders
import numpy as np

def handler(linkage, flat_clusters):
    """
    scipy.cluster.hierarchy.leaders - Extract leaders from hierarchical clustering
    Inputs: linkage (matrix-data), flat_clusters (matrix-data)
    Returns: leaders, nodes
    """
    Z = np.array(linkage)
    T = np.array(flat_clusters)
    ldr, nodes = leaders(Z, T)

    return {
        "leaders": ldr.tolist(),
        "nodes": nodes.tolist()
    }
