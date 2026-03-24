from qutip import Qobj, brcrossterm
import numpy as np

def handle_brcrossterm(params, inputs, request_id):
    H = _d(inputs.get('hamiltonian', {}))
    a_op = _d(inputs.get('operator_a', {}))
    b_op = _d(inputs.get('operator_b', {}))
    gamma = float(params.get('coupling', 0.1))
    sec_cutoff = float(params.get('sec_cutoff', 0.1))
    spectra = lambda w: gamma
    R = brcrossterm(H, a_op, b_op, spectra, sec_cutoff=sec_cutoff)
    return {'operator': {'type': 'super-operator', 'dims': R.dims, 'shape': list(R.shape), 'data_real': np.real(R.full()).tolist(), 'data_imag': np.imag(R.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
