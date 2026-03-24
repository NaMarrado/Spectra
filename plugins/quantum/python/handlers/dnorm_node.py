from qutip import Qobj, dnorm
import numpy as np

def handle_dnorm(params, inputs, request_id):
    A = _deserialize(inputs.get('operator_a', {}))
    B_data = inputs.get('operator_b', {})
    B = _deserialize(B_data) if B_data and 'data_real' in B_data else None
    val = dnorm(A, B)
    return {'value': {'dnorm': float(val)}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
