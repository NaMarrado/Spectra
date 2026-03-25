import numpy as np
from scipy.spatial.distance import directed_hausdorff


def handle_spatial_directed_hausdorff(params, inputs, request_id):
    u_data = inputs.get('u', {})
    u = np.array(u_data.get('value', []))

    v_data = inputs.get('v', {})
    v = np.array(v_data.get('value', []))

    distance, index_u, index_v = directed_hausdorff(u, v)

    return {
        'result': {
            'distance': float(distance),
            'index_u': int(index_u),
            'index_v': int(index_v),
        }
    }
