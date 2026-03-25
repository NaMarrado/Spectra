import numpy as np
from scipy.linalg import funm

def handle_scipy_funm(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    func_name = params.get('func_name', 'exp')

    func_map = {
        'exp': np.exp,
        'log': np.log,
        'sqrt': np.sqrt,
        'cos': np.cos,
        'sin': np.sin
    }

    func = func_map.get(func_name, np.exp)
    result = funm(M, func)

    return {
        'result': {
            'data_real': np.real(result).tolist(),
            'data_imag': np.imag(result).tolist(),
            'shape': list(result.shape)
        }
    }
