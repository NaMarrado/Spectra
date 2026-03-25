import numpy as np
from scipy.spatial.distance import jaccard


def handle_spatial_jaccard_dist(params, inputs, request_id):
    u_data = inputs.get('u', {})
    u = np.array(u_data.get('value', []))

    v_data = inputs.get('v', {})
    v = np.array(v_data.get('value', []))

    distance = jaccard(u, v)

    return {'result': {'distance': float(distance)}}
