from qutip import basis, fock
import numpy as np


def handle_basis_state(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    n = int(params.get('excitation', 0))

    state = basis(N, n)

    return {
        'state': {
            'type': 'ket',
            'dims': state.dims,
            'shape': list(state.shape),
            'data_real': np.real(state.full()).tolist(),
            'data_imag': np.imag(state.full()).tolist(),
            'N': N,
            'n': n,
        }
    }
