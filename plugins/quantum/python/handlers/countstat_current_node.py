from qutip import Qobj, countstat_current
import numpy as np

def handle_countstat_current(params, inputs, request_id):
    L = _d(inputs.get('liouvillian', {}))
    c_ops = [_d(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    curr = countstat_current(L, c_ops=c_ops if c_ops else None)
    return {'value': {'currents': [float(c) for c in curr] if hasattr(curr, '__iter__') else [float(curr)]}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
