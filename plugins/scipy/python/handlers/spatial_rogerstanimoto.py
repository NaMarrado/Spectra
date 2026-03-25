import numpy as np
from scipy.spatial.distance import rogerstanimoto


def handle_spatial_rogerstanimoto(params, inputs, request_id):
    u_data = inputs.get('u', {})
    u = np.array(u_data.get('value', []))

    v_data = inputs.get('v', {})
    v = np.array(v_data.get('value', []))

    distance = rogerstanimoto(u, v)

    return {'result': {'distance': float(distance)}}
