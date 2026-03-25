from scipy.cluster.hierarchy import cut_tree
import numpy as np
import json

def handler(linkage, n_clusters_json, height_json):
    """
    scipy.cluster.hierarchy.cut_tree - Cut hierarchical tree at specified levels
    Input: linkage (matrix-data)
    Params: n_clusters_json (JSON array), height_json (JSON array)
    Returns: cut_matrix
    """
    Z = np.array(linkage)

    n_clusters = None
    height = None

    if n_clusters_json and n_clusters_json.strip():
        n_clusters = json.loads(n_clusters_json)

    if height_json and height_json.strip():
        height = json.loads(height_json)

    result = cut_tree(Z, n_clusters=n_clusters, height=height)

    return {
        "cut_matrix": result.tolist()
    }
