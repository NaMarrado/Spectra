from qutip import Qobj, super_tensor
import numpy as np

def handle_super_tensor(params, inputs, request_id):
    ops = [_d(v) for k, v in sorted(inputs.items()) if v and 'data_real' in v]
    result = super_tensor(*ops)
    return {'operator': {'type': 'super-operator', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
