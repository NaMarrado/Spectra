from qutip import Qobj, sprepost
import numpy as np

def handle_sprepost(params, inputs, request_id):
    A = _deserialize(inputs.get('operator_a', {}))
    B = _deserialize(inputs.get('operator_b', {}))
    result = sprepost(A, B)
    return {'operator': {'type': 'super-operator', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
