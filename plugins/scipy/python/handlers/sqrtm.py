import numpy as np
from scipy.linalg import sqrtm as scipy_sqrtm

def handle_sqrtm(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    result, errest = scipy_sqrtm(M)
    return {'result': {'data_real': np.real(result).tolist(), 'data_imag': np.imag(result).tolist(), 'shape': list(result.shape), 'error_estimate': float(errest)}}
