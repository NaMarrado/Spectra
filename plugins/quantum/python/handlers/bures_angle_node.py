from qutip import Qobj, bures_angle
import numpy as np

def handle_bures_angle(params, inputs, request_id):
    A = _deserialize(inputs.get('state_a', {}))
    B = _deserialize(inputs.get('state_b', {}))
    val = bures_angle(A, B)
    return {'value': {'bures_angle': float(val)}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
