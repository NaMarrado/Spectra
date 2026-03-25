from scipy.cluster.hierarchy import dendrogram
import numpy as np

def handler(linkage):
    """
    scipy.cluster.hierarchy.dendrogram - Plot dendrogram from hierarchical clustering
    Input: linkage (matrix-data)
    Returns: icoord, dcoord, ivl, leaves, color_list
    """
    Z = np.array(linkage)
    result = dendrogram(Z, no_plot=True)

    return {
        "icoord": result.get("icoord", []),
        "dcoord": result.get("dcoord", []),
        "ivl": result.get("ivl", []),
        "leaves": result.get("leaves", []),
        "color_list": result.get("color_list", [])
    }
