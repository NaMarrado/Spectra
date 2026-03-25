from scipy.cluster.hierarchy import maxRstat
import numpy as np

def handler(linkage, inconsistency, i):
    """
    scipy.cluster.hierarchy.maxRstat - Extract maximum R statistic values
    Inputs: linkage (matrix-data), inconsistency (matrix-data)
    Params: i (stat index, default 3)
    Returns: values
    """
    Z = np.array(linkage)
    R = np.array(inconsistency)
    result = maxRstat(Z, R, i=i)

    return {
        "values": result.tolist()
    }
