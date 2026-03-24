from qutip import Qobj, qfunc, ket2dm
import numpy as np

def handle_q_function(params, inputs, request_id):
    state = _deserialize(inputs.get('state', {}))
    if state.isket: state = ket2dm(state)
    x_range = float(params.get('x_range', 5.0))
    x_points = int(params.get('x_points', 100))
    xvec = np.linspace(-x_range, x_range, x_points)
    Q = qfunc(state, xvec, xvec)
    return {'q_function': {'xvec': xvec.tolist(), 'yvec': xvec.tolist(), 'Q': Q.tolist(), 'Q_min': float(np.min(Q)), 'Q_max': float(np.max(Q))}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
