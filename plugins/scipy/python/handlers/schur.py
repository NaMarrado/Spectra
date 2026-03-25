import numpy as np
from scipy.linalg import schur as scipy_schur

def handle_schur(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    output = params.get('output', 'real')
    T, Z = scipy_schur(M, output=output)
    return {'result': {'T_real': np.real(T).tolist(), 'T_imag': np.imag(T).tolist(), 'Z_real': np.real(Z).tolist(), 'Z_imag': np.imag(Z).tolist(), 'shape': list(T.shape)}}
