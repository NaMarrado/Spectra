from qutip import Qobj, entangling_power
import numpy as np

def handle_entangling_power(params, inputs, request_id):
    U = _deserialize(inputs.get('operator', {}))
    val = entangling_power(U)
    return {'value': {'entangling_power': float(val)}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
