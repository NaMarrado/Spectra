from scipy.cluster.hierarchy import leaves_list
import numpy as np

def handler(linkage):
    """
    scipy.cluster.hierarchy.leaves_list - Extract leaf node order from hierarchical clustering
    Input: linkage (matrix-data)
    Returns: leaves
    """
    Z = np.array(linkage)
    result = leaves_list(Z)

    return {
        "leaves": result.tolist()
    }
