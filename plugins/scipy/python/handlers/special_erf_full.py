import numpy as np
from scipy.special import erf


def handle_special_erf_full(params, inputs, request_id):
    matrix_data = inputs.get('matrix', None)

    if matrix_data is not None:
        z_array = np.array(matrix_data.get('data', []))
        result_array = erf(z_array)
        return {'result': {'data': result_array.tolist()}}

    z = float(params.get('z', 0.0))
    result = float(erf(z))
    return {'result': {'value': result}}
