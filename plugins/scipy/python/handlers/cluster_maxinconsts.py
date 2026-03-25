from scipy.cluster.hierarchy import maxinconsts
import numpy as np

def handler(linkage, inconsistency):
    """
    scipy.cluster.hierarchy.maxinconsts - Extract maximum inconsistencies from hierarchical clustering
    Inputs: linkage (matrix-data), inconsistency (matrix-data)
    Returns: values
    """
    Z = np.array(linkage)
    R = np.array(inconsistency)
    result = maxinconsts(Z, R)

    return {
        "values": result.tolist()
    }
