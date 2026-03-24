from qutip import Qobj, propagator
import numpy as np

def handle_propagator(params, inputs, request_id):
    H = _deserialize(inputs.get('hamiltonian', {}))
    t = float(params.get('time', 1.0))
    c_ops = [_deserialize(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    U = propagator(H, t, c_ops=c_ops if c_ops else None)
    return {'operator': {'type': 'operator', 'dims': U.dims, 'shape': list(U.shape), 'data_real': np.real(U.full()).tolist(), 'data_imag': np.imag(U.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
