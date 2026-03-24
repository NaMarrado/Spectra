from qutip import Qobj, floquet_master_equation_rates
import numpy as np

def handle_floquet_me_rates(params, inputs, request_id):
    floquet_data = inputs.get('floquet_data', {})
    H = _d(inputs.get('hamiltonian', {}))
    c_op = _d(inputs.get('operator', {}))
    T = float(floquet_data.get('T', 1.0))
    w_th = float(params.get('w_th', 0.0))
    kmax = int(params.get('kmax', 5))
    f_modes_0 = [_d(m) for m in floquet_data.get('modes', [])]
    f_energies = np.array(floquet_data.get('energies', []))
    gamma = float(params.get('coupling', 0.1))
    J_cb = lambda w: gamma
    Delta, X, Gamma, A = floquet_master_equation_rates(f_modes_0, f_energies, c_op, H, T, {}, J_cb, w_th, kmax=kmax)
    return {'value': {'Delta': np.real(Delta).tolist(), 'Gamma': np.real(Gamma).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
