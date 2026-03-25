from scipy.cluster.vq import kmeans2
import numpy as np

def handler(data, k, iter, minit):
    """
    scipy.cluster.vq.kmeans2 - Perform k-means clustering (simple version)
    Input: data (matrix-data)
    Params: k (3), iter (20), minit (random|points|++)
    Returns: centroids, labels
    """
    X = np.array(data)
    centroids, labels = kmeans2(X, k, iter=iter, thresh=1e-05, minit=minit)

    return {
        "centroids": centroids.tolist(),
        "labels": labels.tolist()
    }
