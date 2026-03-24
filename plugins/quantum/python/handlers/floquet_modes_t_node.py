from qutip import Qobj, floquet_modes_t
import numpy as np

def handle_floquet_modes_t(params, inputs, request_id):
    floquet_data = inputs.get('floquet_data', {})
    H = _d(inputs.get('hamiltonian', {}))
    t = float(params.get('time', 0.5))
    T = float(floquet_data.get('T', 1.0))
    f_modes_0 = [_d(m) for m in floquet_data.get('modes', [])]
    f_energies = np.array(floquet_data.get('energies', []))
    modes_t = floquet_modes_t(f_modes_0, f_energies, t, H, T)
    result = [{'dims': m.dims, 'shape': list(m.shape), 'data_real': np.real(m.full()).tolist(), 'data_imag': np.imag(m.full()).tolist()} for m in modes_t]
    return {'floquet_data': {'modes': result, 'energies': f_energies.tolist(), 'T': T, 't': t}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
