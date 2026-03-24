from qutip import Qobj, wigner_transform
import numpy as np

def handle_wigner_transform(params, inputs, request_id):
    psi = _d(inputs.get('state', {}))
    j = float(params.get('j', 0.5))
    steps = int(params.get('steps', 50))
    fullparity = params.get('fullparity', True)
    result = wigner_transform(psi, j, bool(fullparity), steps, [])
    return {'wigner': {'type': 'wigner_transform', 'data': np.real(result).tolist() if hasattr(result, 'tolist') else result}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
