from qutip import Qobj, ket2dm
import numpy as np

def handle_ket2dm(params, inputs, request_id):
    ket = _d(inputs.get('state', {}))
    dm = ket2dm(ket)
    return {'state': {'type': 'dm', 'dims': dm.dims, 'shape': list(dm.shape), 'data_real': np.real(dm.full()).tolist(), 'data_imag': np.imag(dm.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
