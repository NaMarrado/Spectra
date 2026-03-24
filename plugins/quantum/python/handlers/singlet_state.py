from qutip import singlet_state
import numpy as np

def handle_singlet_state(params, inputs, request_id):
    state = singlet_state()
    return {'state': {'type': 'ket', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist()}}
