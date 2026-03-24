from qutip import Qobj, ket2dm
import numpy as np


def handle_partial_trace(params, inputs, request_id):
    state_data = inputs.get('state', {})
    keep_str = params.get('keep_indices', '0')

    state = _deserialize_qobj(state_data)
    if state.isket:
        state = ket2dm(state)

    keep = [int(x.strip()) for x in keep_str.split(',')]

    reduced = state.ptrace(keep)

    return {
        'reduced_state': {
            'type': 'dm',
            'dims': reduced.dims,
            'shape': list(reduced.shape),
            'data_real': np.real(reduced.full()).tolist(),
            'data_imag': np.imag(reduced.full()).tolist(),
            'kept_indices': keep,
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
