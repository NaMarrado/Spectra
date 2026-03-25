import numpy as np
from scipy.spatial.distance import sqeuclidean


def handle_spatial_sqeuclidean(params, inputs, request_id):
    u_data = inputs.get('u', {})
    u = np.array(u_data.get('value', []))

    v_data = inputs.get('v', {})
    v = np.array(v_data.get('value', []))

    distance = sqeuclidean(u, v)

    return {'result': {'distance': float(distance)}}
