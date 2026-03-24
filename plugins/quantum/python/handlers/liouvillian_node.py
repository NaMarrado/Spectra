from qutip import Qobj, liouvillian
import numpy as np

def handle_liouvillian(params, inputs, request_id):
    H = _d(inputs.get('hamiltonian', {}))
    c_ops = [_d(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    L = liouvillian(H, c_ops if c_ops else None)
    return {'operator': {'type': 'super-operator', 'dims': L.dims, 'shape': list(L.shape), 'data_real': np.real(L.full()).tolist(), 'data_imag': np.imag(L.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
