from qutip import Qobj, wigner, ket2dm
import numpy as np


def handle_wigner_function(params, inputs, request_id):
    state_data = inputs.get('state', {})
    x_range = float(params.get('x_range', 5.0))
    x_points = int(params.get('x_points', 100))

    state = _deserialize_qobj(state_data)
    if state.isket:
        state = ket2dm(state)

    xvec = np.linspace(-x_range, x_range, x_points)

    W = wigner(state, xvec, xvec)

    return {
        'wigner': {
            'xvec': xvec.tolist(),
            'yvec': xvec.tolist(),
            'W': W.tolist(),
            'W_min': float(np.min(W)),
            'W_max': float(np.max(W)),
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
