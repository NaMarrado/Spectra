from qutip import Qobj, countstat_current_noise
import numpy as np

def handle_countstat_noise(params, inputs, request_id):
    L = _d(inputs.get('liouvillian', {}))
    c_ops = [_d(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    noise = countstat_current_noise(L, c_ops)
    return {'value': {'noise': np.real(noise).tolist() if hasattr(noise, 'tolist') else float(noise)}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
