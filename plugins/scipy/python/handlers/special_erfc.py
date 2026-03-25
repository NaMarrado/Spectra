import numpy as np
from scipy.special import erfc


def handle_special_erfc(params, inputs, request_id):
    matrix_data = inputs.get('matrix', None)

    if matrix_data is not None:
        z_array = np.array(matrix_data.get('data', []))
        result_array = erfc(z_array)
        return {'result': {'data': result_array.tolist()}}

    z = float(params.get('z', 0.0))
    result = float(erfc(z))
    return {'result': {'value': result}}
