from qutip import qstate
import numpy as np

def handle_qstate(params, inputs, request_id):
    string = params.get('state_string', 'ud')
    state = qstate(string)
    return {'state': {'type': 'ket', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist()}}
