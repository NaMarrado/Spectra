from qutip import Qobj, correlation_3op, ket2dm
import numpy as np

def handle_correlation_3op(params, inputs, request_id):
    state0 = _d(inputs.get('initial_state', {}))
    if state0.isket: state0 = ket2dm(state0)
    A = _d(inputs.get('operator_a', {}))
    B = _d(inputs.get('operator_b', {}))
    C = _d(inputs.get('operator_c', {}))
    t_max = float(params.get('t_max', 10.0))
    tau_max = float(params.get('tau_max', 10.0))
    t_steps = int(params.get('t_steps', 50))
    tau_steps = int(params.get('tau_steps', 50))
    tlist = np.linspace(0, t_max, t_steps)
    taulist = np.linspace(0, tau_max, tau_steps)
    solver = params.get('solver', 'me')
    corr = correlation_3op(solver, state0, tlist, taulist, A=A, B=B, C=C)
    return {'correlation': {'type': '3op', 'tlist': tlist.tolist(), 'taulist': taulist.tolist(), 'real': np.real(corr).tolist(), 'imag': np.imag(corr).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
