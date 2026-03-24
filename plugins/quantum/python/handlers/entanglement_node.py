from qutip import Qobj, concurrence, negativity, ket2dm
import numpy as np


def handle_entanglement(params, inputs, request_id):
    state_data = inputs.get('state', {})
    measure = params.get('measure', 'concurrence')
    subsys = int(params.get('subsystem', 0))

    state = _deserialize_qobj(state_data)
    if state.isket:
        state = ket2dm(state)

    if measure == 'concurrence':
        val = concurrence(state)
    elif measure == 'negativity':
        val = negativity(state, subsys)
    elif measure == 'log_negativity':
        val = negativity(state, subsys, logarithmic=True)
    else:
        raise ValueError(f'Unknown measure: {measure}')

    return {
        'entanglement': {
            'value': float(val),
            'measure': measure,
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
