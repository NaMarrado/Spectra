import numpy as np
from scipy.special import erf as scipy_erf, erfc as scipy_erfc


def handle_erf(params, inputs, request_id):
    data = inputs.get('data', {})
    func_type = params.get('function', 'erf')

    values = np.array(data.get('data', data.get('x', [0])))

    if func_type == 'erfc':
        result = scipy_erfc(values)
    else:
        result = scipy_erf(values)

    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
