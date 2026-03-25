from scipy.cluster.hierarchy import fclusterdata
import numpy as np

def handler(data, t, method, metric):
    """
    scipy.cluster.hierarchy.fclusterdata - Cluster input data using hierarchical clustering
    Input: data (matrix-data)
    Params: t (threshold), method (single|complete|average|weighted|centroid|median|ward), metric (euclidean|cityblock|cosine)
    Returns: labels
    """
    X = np.array(data)
    labels = fclusterdata(X, t, method=method, metric=metric)

    return {
        "labels": labels.tolist()
    }
