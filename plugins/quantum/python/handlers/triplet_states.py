from qutip import triplet_states
import numpy as np

def handle_triplet_states(params, inputs, request_id):
    states = triplet_states()
    result = []
    for s in states:
        result.append({'dims': s.dims, 'shape': list(s.shape), 'data_real': np.real(s.full()).tolist(), 'data_imag': np.imag(s.full()).tolist()})
    return {'states': {'type': 'state_list', 'states': result, 'count': len(result)}}
