import numpy as np
from scipy.spatial.distance import jensenshannon


def handle_spatial_jensenshannon(params, inputs, request_id):
    p_data = inputs.get('p', {})
    p = np.array(p_data.get('value', []))

    q_data = inputs.get('q', {})
    q = np.array(q_data.get('value', []))

    distance = jensenshannon(p, q)

    return {'result': {'distance': float(distance)}}
