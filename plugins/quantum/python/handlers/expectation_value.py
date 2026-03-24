from qutip import Qobj, expect
import numpy as np


def handle_expectation_value(params, inputs, request_id):
    state_data = inputs.get('state', {})
    op_data = inputs.get('operator', {})

    state = _deserialize_qobj(state_data)
    op = _deserialize_qobj(op_data)

    val = expect(op, state)

    return {
        'value': {
            'real': float(np.real(val)),
            'imag': float(np.imag(val)),
            'magnitude': float(abs(val)),
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
