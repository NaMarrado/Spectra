from qutip import Qobj, simdiag
import numpy as np

def handle_simdiag(params, inputs, request_id):
    ops = [_d(v) for k, v in sorted(inputs.items()) if v and 'data_real' in v]
    evals, evecs = simdiag(ops, evals=True)
    return {'value': {'eigenvalues': [e.tolist() if hasattr(e, 'tolist') else list(e) for e in evals], 'num_operators': len(ops)}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
