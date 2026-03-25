from scipy.cluster.hierarchy import to_tree
import numpy as np

def handler(linkage):
    """
    scipy.cluster.hierarchy.to_tree - Convert linkage matrix to tree structure
    Input: linkage (matrix-data)
    Returns: pre_order, count
    """
    Z = np.array(linkage)
    tree = to_tree(Z)
    pre_order = tree.pre_order()

    return {
        "pre_order": pre_order.tolist(),
        "count": int(tree.get_count())
    }
