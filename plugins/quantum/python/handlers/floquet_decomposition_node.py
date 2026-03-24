from qutip import Qobj, floquet_state_decomposition
import numpy as np

def handle_floquet_decomposition(params, inputs, request_id):
    floquet_data = inputs.get('floquet_data', {})
    psi = _d(inputs.get('state', {}))
    f_states = [_d(s) for s in floquet_data.get('modes', floquet_data.get('states', []))]
    f_energies = np.array(floquet_data.get('energies', []))
    f_coeff = floquet_state_decomposition(f_states, f_energies, psi)
    return {'value': {'coefficients_real': np.real(f_coeff).tolist(), 'coefficients_imag': np.imag(f_coeff).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
