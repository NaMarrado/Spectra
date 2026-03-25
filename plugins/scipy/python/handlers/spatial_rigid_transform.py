import numpy as np


def handle_spatial_rigid_transform(params, inputs, request_id):
    rotation_json = params.get('rotation_json', [[1, 0, 0], [0, 1, 0], [0, 0, 1]])
    rotation = np.array(rotation_json)

    translation_json = params.get('translation_json', [0, 0, 0])
    translation = np.array(translation_json)

    matrix_4x4 = np.eye(4)
    matrix_4x4[:3, :3] = rotation
    matrix_4x4[:3, 3] = translation

    return {
        'result': {
            'matrix_4x4': matrix_4x4.tolist(),
        }
    }
