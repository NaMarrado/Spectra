from qutip import Qobj, variance
import numpy as np

def handle_variance(params, inputs, request_id):
    op = _deserialize(inputs.get('operator', {}))
    state = _deserialize(inputs.get('state', {}))
    val = variance(op, state)
    return {'value': {'variance': float(np.real(val))}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
