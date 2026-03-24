from qutip import Qobj, floquet_wavefunction_t
import numpy as np

def handle_floquet_wavefunction_t(params, inputs, request_id):
    floquet_data = inputs.get('floquet_data', {})
    H = _d(inputs.get('hamiltonian', {}))
    t = float(params.get('time', 0.5))
    T = float(floquet_data.get('T', 1.0))
    f_modes_0 = [_d(m) for m in floquet_data.get('modes', [])]
    f_energies = np.array(floquet_data.get('energies', []))
    f_coeff_str = params.get('coefficients', '1,0')
    f_coeff = np.array([float(x) for x in f_coeff_str.split(',')])
    psi = floquet_wavefunction_t(f_modes_0, f_energies, f_coeff, t, H, T)
    return {'state': {'type': 'ket', 'dims': psi.dims, 'shape': list(psi.shape), 'data_real': np.real(psi.full()).tolist(), 'data_imag': np.imag(psi.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
