from scipy.cluster.hierarchy import num_obs_linkage
import numpy as np

def handler(linkage):
    """
    scipy.cluster.hierarchy.num_obs_linkage - Extract number of observations from linkage
    Input: linkage (matrix-data)
    Returns: value (int)
    """
    Z = np.array(linkage)
    result = num_obs_linkage(Z)

    return {
        "value": int(result)
    }
