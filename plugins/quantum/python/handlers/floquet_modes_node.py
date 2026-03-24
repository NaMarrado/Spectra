from qutip import Qobj, floquet_modes
import numpy as np

def handle_floquet_modes(params, inputs, request_id):
    H = _d(inputs.get('hamiltonian', {}))
    T = float(params.get('T_period', 1.0))
    sort = params.get('sort', False)
    f_modes, f_energies = floquet_modes(H, T, sort=bool(sort))
    modes = [{'dims': m.dims, 'shape': list(m.shape), 'data_real': np.real(m.full()).tolist(), 'data_imag': np.imag(m.full()).tolist()} for m in f_modes]
    return {'floquet_data': {'modes': modes, 'energies': f_energies.tolist() if hasattr(f_energies, 'tolist') else list(f_energies), 'T': T}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
