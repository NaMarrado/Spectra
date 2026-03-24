from qutip import Qobj, floquet_tensor
import numpy as np

def handle_floquet_tensor(params, inputs, request_id):
    H = _d(inputs.get('hamiltonian', {}))
    T = float(params.get('T_period', 1.0))
    w_th = float(params.get('w_th', 0.0))
    kmax = int(params.get('kmax', 5))
    gamma = float(params.get('coupling', 0.1))
    c_ops = [_d(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    spectra_cb = [lambda w: gamma] * len(c_ops)
    R = floquet_tensor(H, c_ops, spectra_cb, T=T, w_th=w_th, kmax=kmax)
    return {'operator': {'type': 'super-operator', 'dims': R.dims, 'shape': list(R.shape), 'data_real': np.real(R.full()).tolist(), 'data_imag': np.imag(R.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
