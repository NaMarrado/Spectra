from qutip import Qobj, correlation_3op_2t, ket2dm
import numpy as np

def handle_correlation_3op_2t(params, inputs, request_id):
    H = _d(inputs.get('hamiltonian', {}))
    state0 = _d(inputs.get('initial_state', {}))
    if state0.isket: state0 = ket2dm(state0)
    a_op = _d(inputs.get('operator_a', {}))
    b_op = _d(inputs.get('operator_b', {}))
    c_op = _d(inputs.get('operator_c', {}))
    t_max = float(params.get('t_max', 10.0))
    tau_max = float(params.get('tau_max', 10.0))
    t_steps = int(params.get('t_steps', 50))
    tau_steps = int(params.get('tau_steps', 50))
    tlist = np.linspace(0, t_max, t_steps)
    taulist = np.linspace(0, tau_max, tau_steps)
    c_ops = [_d(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    corr = correlation_3op_2t(H, state0, tlist, taulist, c_ops, a_op, b_op, c_op)
    return {'correlation': {'type': '3op_2t', 'tlist': tlist.tolist(), 'taulist': taulist.tolist(), 'real': np.real(corr).tolist(), 'imag': np.imag(corr).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
