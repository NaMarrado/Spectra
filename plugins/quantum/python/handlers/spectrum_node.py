from qutip import Qobj, spectrum, ket2dm
import numpy as np

def handle_spectrum(params, inputs, request_id):
    H = _d(inputs.get('hamiltonian', {}))
    a_op = _d(inputs.get('operator_a', {}))
    b_op = _d(inputs.get('operator_b', {}))
    w_min = float(params.get('w_min', -10.0))
    w_max = float(params.get('w_max', 10.0))
    w_steps = int(params.get('w_steps', 200))
    wlist = np.linspace(w_min, w_max, w_steps)
    c_ops = [_d(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    spec = spectrum(H, wlist, c_ops, a_op, b_op)
    return {'spectrum_result': {'type': 'power_spectrum', 'wlist': wlist.tolist(), 'spectrum': np.real(spec).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
