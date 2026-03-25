import numpy as np
from scipy.spatial.distance import cityblock


def handle_spatial_cityblock(params, inputs, request_id):
    u_data = inputs.get('u', {})
    u = np.array(u_data.get('value', []))

    v_data = inputs.get('v', {})
    v = np.array(v_data.get('value', []))

    distance = cityblock(u, v)

    return {'result': {'distance': float(distance)}}
