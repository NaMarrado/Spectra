from qutip import Qobj, spin_wigner, ket2dm
import numpy as np

def handle_spin_wigner(params, inputs, request_id):
    state = _d(inputs.get('state', {}))
    if state.isket: state = ket2dm(state)
    theta_points = int(params.get('theta_points', 50))
    phi_points = int(params.get('phi_points', 50))
    theta = np.linspace(0, np.pi, theta_points)
    phi = np.linspace(0, 2 * np.pi, phi_points)
    W = spin_wigner(state, theta, phi)
    return {'wigner': {'type': 'spin_wigner', 'theta': theta.tolist(), 'phi': phi.tolist(), 'W': np.real(W).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
