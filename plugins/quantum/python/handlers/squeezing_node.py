from qutip import Qobj, squeezing
import numpy as np

def handle_squeezing(params, inputs, request_id):
    a1 = _deserialize(inputs.get('operator_a', {}))
    a2 = _deserialize(inputs.get('operator_b', {}))
    z = float(params.get('z', 0.5))
    op = squeezing(a1, a2, z)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
