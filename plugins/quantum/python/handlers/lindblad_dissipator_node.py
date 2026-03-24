from qutip import Qobj, lindblad_dissipator
import numpy as np

def handle_lindblad_dissipator(params, inputs, request_id):
    a = _d(inputs.get('operator_a', {}))
    b_data = inputs.get('operator_b', {})
    b = _d(b_data) if b_data and 'data_real' in b_data else None
    D = lindblad_dissipator(a, b)
    return {'operator': {'type': 'super-operator', 'dims': D.dims, 'shape': list(D.shape), 'data_real': np.real(D.full()).tolist(), 'data_imag': np.imag(D.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
