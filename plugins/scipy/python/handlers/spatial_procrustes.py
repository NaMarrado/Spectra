import numpy as np
from scipy.spatial.distance import procrustes


def handle_spatial_procrustes(params, inputs, request_id):
    data1_input = inputs.get('data1', {})
    data1 = np.array(data1_input.get('value', []))

    data2_input = inputs.get('data2', {})
    data2 = np.array(data2_input.get('value', []))

    mtx1, mtx2, disparity = procrustes(data1, data2)

    return {
        'result': {
            'mtx1': mtx1.tolist(),
            'mtx2': mtx2.tolist(),
            'disparity': float(disparity),
        }
    }
