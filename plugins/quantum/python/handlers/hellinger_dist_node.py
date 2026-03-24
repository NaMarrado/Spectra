from qutip import Qobj, hellinger_dist
import numpy as np

def handle_hellinger_dist(params, inputs, request_id):
    A = _deserialize(inputs.get('state_a', {}))
    B = _deserialize(inputs.get('state_b', {}))
    val = hellinger_dist(A, B)
    return {'value': {'hellinger_dist': float(val)}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
