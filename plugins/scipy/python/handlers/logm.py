import numpy as np
from scipy.linalg import logm as scipy_logm

def handle_logm(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    result = scipy_logm(M)
    return {'result': {'data_real': np.real(result).tolist(), 'data_imag': np.imag(result).tolist(), 'shape': list(result.shape)}}
