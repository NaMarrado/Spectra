import numpy as np
from scipy.spatial.transform import Rotation


def handle_spatial_rotation(params, inputs, request_id):
    angles_json = params.get('angles_json', [0, 0, 0])
    angles = np.array(angles_json)
    seq = params.get('seq', 'xyz')

    rot = Rotation.from_euler(seq, angles, degrees=False)
    matrix = rot.as_matrix()
    quaternion = rot.as_quat()

    return {
        'result': {
            'matrix': matrix.tolist(),
            'quaternion': quaternion.tolist(),
        }
    }
