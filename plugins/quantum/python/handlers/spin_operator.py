from qutip import jmat
import numpy as np


def handle_spin_operator(params, inputs, request_id):
    j = float(params.get('j', 0.5))
    direction = params.get('direction', 'z')

    op = jmat(j, which=direction)

    return {
        'operator': {
            'type': 'operator',
            'dims': op.dims,
            'shape': list(op.shape),
            'data_real': np.real(op.full()).tolist(),
            'data_imag': np.imag(op.full()).tolist(),
            'j': j,
            'direction': direction,
        }
    }
