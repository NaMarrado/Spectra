import numpy as np
from scipy.spatial.distance import minkowski


def handle_spatial_minkowski_distance_p(params, inputs, request_id):
    u_data = inputs.get('u', {})
    u = np.array(u_data.get('value', []))

    v_data = inputs.get('v', {})
    v = np.array(v_data.get('value', []))

    p = float(params.get('p', 2))

    distance_power = minkowski(u, v, p=p) ** p

    return {'result': {'distance_power': float(distance_power)}}
