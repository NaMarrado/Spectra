import numpy as np
from scipy.spatial.distance import seuclidean


def handle_spatial_seuclidean(params, inputs, request_id):
    u_data = inputs.get('u', {})
    u = np.array(u_data.get('value', []))

    v_data = inputs.get('v', {})
    v = np.array(v_data.get('value', []))

    var_data = inputs.get('V', {})
    var = np.array(var_data.get('value', []))

    distance = seuclidean(u, v, V=var)

    return {'result': {'distance': float(distance)}}
