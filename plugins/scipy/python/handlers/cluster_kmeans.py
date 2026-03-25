from scipy.cluster.vq import kmeans
import numpy as np

def handler(data, k):
    """
    scipy.cluster.vq.kmeans - Perform k-means clustering
    Input: data (matrix-data)
    Params: k (number of clusters, default 3)
    Returns: codebook, distortion
    """
    obs = np.array(data)
    centroids, distortion = kmeans(obs, k)

    return {
        "codebook": centroids.tolist(),
        "distortion": float(distortion)
    }
