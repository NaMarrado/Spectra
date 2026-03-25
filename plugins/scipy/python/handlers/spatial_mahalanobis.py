import numpy as np
from scipy.spatial.distance import mahalanobis


def handle_spatial_mahalanobis(params, inputs, request_id):
    u_data = inputs.get('u', {})
    u = np.array(u_data.get('value', []))

    v_data = inputs.get('v', {})
    v = np.array(v_data.get('value', []))

    vi_data = inputs.get('VI', {})
    vi = np.array(vi_data.get('value', []))

    distance = mahalanobis(u, v, VI=vi)

    return {'result': {'distance': float(distance)}}
