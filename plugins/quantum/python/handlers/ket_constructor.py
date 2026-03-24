from qutip import Qobj
import numpy as np

def handle_ket_constructor(params, inputs, request_id):
    coeffs_str = params.get('coefficients', '1,0')
    parts = [float(x.strip()) for x in coeffs_str.split(',')]
    arr = np.array(parts).reshape(-1, 1)
    state = Qobj(arr).unit()
    return {'state': {'type': 'ket', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist()}}
