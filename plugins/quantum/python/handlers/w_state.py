from qutip import w_state
import numpy as np

def handle_w_state(params, inputs, request_id):
    N = int(params.get('num_qubits', 3))
    state = w_state(N)
    return {'state': {'type': 'ket', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist(), 'num_qubits': N}}
