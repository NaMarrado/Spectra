from qutip import Qobj, coherence_function_g2, ket2dm
import numpy as np

def handle_coherence_g2(params, inputs, request_id):
    H = _d(inputs.get('hamiltonian', {}))
    state0 = _d(inputs.get('initial_state', {}))
    if state0.isket: state0 = ket2dm(state0)
    a_op = _d(inputs.get('operator', {}))
    tau_max = float(params.get('tau_max', 10.0))
    tau_steps = int(params.get('tau_steps', 200))
    taulist = np.linspace(0, tau_max, tau_steps)
    c_ops = [_d(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    g2 = coherence_function_g2(H, state0, taulist, c_ops, a_op)
    return {'correlation': {'type': 'g2', 'taulist': taulist.tolist(), 'real': np.real(g2).tolist(), 'imag': np.imag(g2).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
