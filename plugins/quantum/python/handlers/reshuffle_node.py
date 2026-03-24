from qutip import Qobj, reshuffle
import numpy as np

def handle_reshuffle(params, inputs, request_id):
    op = _d(inputs.get('operator', {}))
    result = reshuffle(op)
    return {'operator': {'type': 'super-operator', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
