from qutip import Qobj, vector_to_operator
import numpy as np

def handle_vector_to_op(params, inputs, request_id):
    vec = _d(inputs.get('state', {}))
    result = vector_to_operator(vec)
    return {'operator': {'type': 'operator', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
