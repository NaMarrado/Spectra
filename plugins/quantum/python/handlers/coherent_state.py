from qutip import coherent, coherent_dm
import numpy as np


def handle_coherent_state(params, inputs, request_id):
    N = int(params.get('dimensions', 20))
    alpha_real = float(params.get('alpha_real', 2.0))
    alpha_imag = float(params.get('alpha_imag', 0.0))
    alpha = complex(alpha_real, alpha_imag)
    output_type = params.get('output_type', 'ket')

    if output_type == 'dm':
        state = coherent_dm(N, alpha)
        stype = 'dm'
    else:
        state = coherent(N, alpha)
        stype = 'ket'

    return {
        'state': {
            'type': stype,
            'dims': state.dims,
            'shape': list(state.shape),
            'data': [[c.real, c.imag] for row in state.full().tolist() for c in [complex(row[0]) if isinstance(row, list) else complex(row)]],
            'data_real': np.real(state.full()).tolist(),
            'data_imag': np.imag(state.full()).tolist(),
            'N': N,
            'alpha': [alpha_real, alpha_imag],
        }
    }
