from qutip import thermal_dm
import numpy as np


def handle_thermal_state(params, inputs, request_id):
    N = int(params.get('dimensions', 20))
    n_bar = float(params.get('mean_photons', 1.0))

    state = thermal_dm(N, n_bar)

    return {
        'state': {
            'type': 'dm',
            'dims': state.dims,
            'shape': list(state.shape),
            'data_real': np.real(state.full()).tolist(),
            'data_imag': np.imag(state.full()).tolist(),
            'N': N,
            'n_bar': n_bar,
        }
    }
