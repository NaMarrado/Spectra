from qutip import Qobj, unitarity
import numpy as np

def handle_unitarity(params, inputs, request_id):
    oper = _deserialize(inputs.get('operator', {}))
    val = unitarity(oper)
    return {'value': {'unitarity': float(val)}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
