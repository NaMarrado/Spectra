from qutip import Qobj, entropy_vn, entropy_linear, ket2dm
import numpy as np


def handle_entropy(params, inputs, request_id):
    state_data = inputs.get('state', {})
    entropy_type = params.get('type', 'von_neumann')

    state = _deserialize_qobj(state_data)
    if state.isket:
        state = ket2dm(state)

    if entropy_type == 'von_neumann':
        val = entropy_vn(state)
    elif entropy_type == 'linear':
        val = entropy_linear(state)
    else:
        raise ValueError(f'Unknown entropy type: {entropy_type}')

    return {
        'entropy': {
            'value': float(val),
            'type': entropy_type,
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
