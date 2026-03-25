import numpy as np
from scipy.spatial.transform import RotationSpline, Rotation


def handle_spatial_rotation_spline(params, inputs, request_id):
    key_times_json = params.get('key_times_json', [0, 1])
    key_times = np.array(key_times_json)

    key_angles_json = params.get('key_angles_json', [[0, 0, 0], [1, 1, 1]])
    key_angles = np.array(key_angles_json)

    num_points = int(params.get('num_points', 100))

    rotations = Rotation.from_euler('xyz', key_angles, degrees=False)
    spline = RotationSpline(key_times, rotations)

    t_new = np.linspace(key_times.min(), key_times.max(), num_points)
    result_rotations = spline(t_new)
    matrices = result_rotations.as_matrix()

    return {
        'result': {
            'matrices': matrices.tolist(),
        }
    }
