from qutip import Qobj, spin_q_function, ket2dm
import numpy as np

def handle_spin_q_function(params, inputs, request_id):
    state = _d(inputs.get('state', {}))
    if state.isket: state = ket2dm(state)
    theta_points = int(params.get('theta_points', 50))
    phi_points = int(params.get('phi_points', 50))
    theta = np.linspace(0, np.pi, theta_points)
    phi = np.linspace(0, 2 * np.pi, phi_points)
    Q = spin_q_function(state, theta, phi)
    return {'q_function': {'type': 'spin_q', 'theta': theta.tolist(), 'phi': phi.tolist(), 'Q': np.real(Q).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
