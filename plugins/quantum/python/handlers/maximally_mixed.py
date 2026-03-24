from qutip import maximally_mixed_dm
import numpy as np


def handle_maximally_mixed(params, inputs, request_id):
    N = int(params.get('dimensions', 2))

    state = maximally_mixed_dm(N)

    return {
        'state': {
            'type': 'dm',
            'dims': state.dims,
            'shape': list(state.shape),
            'data_real': np.real(state.full()).tolist(),
            'data_imag': np.imag(state.full()).tolist(),
            'N': N,
        }
    }
