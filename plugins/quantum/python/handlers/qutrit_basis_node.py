from qutip import qutrit_basis
import numpy as np

def handle_qutrit_basis(params, inputs, request_id):
    states = qutrit_basis()
    result = []
    for s in states:
        result.append({'dims': s.dims, 'shape': list(s.shape), 'data_real': np.real(s.full()).tolist(), 'data_imag': np.imag(s.full()).tolist()})
    return {'states': {'type': 'state_list', 'states': result, 'count': len(result)}}
