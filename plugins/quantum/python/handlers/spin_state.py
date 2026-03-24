from qutip import spin_state, spin_coherent
import numpy as np


def handle_spin_state(params, inputs, request_id):
    j = float(params.get('j', 0.5))
    mode = params.get('mode', 'basis')

    if mode == 'coherent':
        theta = float(params.get('theta', 0.0))
        phi = float(params.get('phi', 0.0))
        state = spin_coherent(j, theta, phi)
    else:
        m_str = params.get('m', 'j')
        m = j if m_str == 'j' else float(m_str)
        state = spin_state(j, m)

    return {
        'state': {
            'type': 'ket' if state.isket else 'dm',
            'dims': state.dims,
            'shape': list(state.shape),
            'data_real': np.real(state.full()).tolist(),
            'data_imag': np.imag(state.full()).tolist(),
            'j': j,
        }
    }
