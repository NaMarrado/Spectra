from qutip import bell_state
import numpy as np

BELL_MAP = {
    'phi_plus': '00',
    'phi_minus': '01',
    'psi_plus': '10',
    'psi_minus': '11',
}


def handle_bell_state(params, inputs, request_id):
    bell_type = params.get('bell_type', 'phi_plus')
    state_str = BELL_MAP.get(bell_type, '00')

    state = bell_state(state_str)

    return {
        'state': {
            'type': 'ket',
            'dims': state.dims,
            'shape': list(state.shape),
            'data_real': np.real(state.full()).tolist(),
            'data_imag': np.imag(state.full()).tolist(),
            'bell_type': bell_type,
        }
    }
