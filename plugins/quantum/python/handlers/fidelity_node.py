from qutip import Qobj, fidelity, tracedist
import numpy as np


def handle_fidelity(params, inputs, request_id):
    state_a = _deserialize_qobj(inputs.get('state_a', {}))
    state_b = _deserialize_qobj(inputs.get('state_b', {}))

    f = fidelity(state_a, state_b)
    td = tracedist(state_a, state_b)

    return {
        'fidelity': {
            'fidelity': float(f),
            'trace_distance': float(td),
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
