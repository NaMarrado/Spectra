from qutip import Qobj, temporal_basis_vector
import numpy as np

def handle_temporal_basis(params, inputs, request_id):
    indices_str = params.get('indices', '0')
    indices = [int(x.strip()) for x in indices_str.split(',')]
    n_time_bins = int(params.get('n_time_bins', 10))
    state = temporal_basis_vector(indices, n_time_bins)
    return {'state': {'type': 'ket', 'dims': state.dims, 'shape': list(state.shape), 'data_real': np.real(state.full()).tolist(), 'data_imag': np.imag(state.full()).tolist()}}
