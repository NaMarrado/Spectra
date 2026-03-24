from qutip import Qobj, bloch_redfield_tensor
import numpy as np

def handle_br_tensor(params, inputs, request_id):
    H = _d(inputs.get('hamiltonian', {}))
    a_op = _d(inputs.get('operator', {}))
    sec_cutoff = float(params.get('sec_cutoff', 0.1))
    gamma = float(params.get('coupling', 0.1))
    a_ops = [[a_op, lambda w: gamma]]
    c_ops = [_d(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    R = bloch_redfield_tensor(H, a_ops, c_ops=c_ops if c_ops else None, sec_cutoff=sec_cutoff)
    return {'operator': {'type': 'super-operator', 'dims': R.dims, 'shape': list(R.shape), 'data_real': np.real(R.full()).tolist(), 'data_imag': np.imag(R.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
