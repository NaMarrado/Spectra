from qutip import Qobj, floquet_modes_table
import numpy as np

def handle_floquet_modes_table(params, inputs, request_id):
    floquet_data = inputs.get('floquet_data', {})
    H = _d(inputs.get('hamiltonian', {}))
    T = float(floquet_data.get('T', 1.0))
    t_steps = int(params.get('time_steps', 100))
    tlist = np.linspace(0, T, t_steps)
    f_modes_0 = [_d(m) for m in floquet_data.get('modes', [])]
    f_energies = np.array(floquet_data.get('energies', []))
    table = floquet_modes_table(f_modes_0, f_energies, tlist, H, T)
    return {'floquet_data': {'type': 'modes_table', 'T': T, 'tlist': tlist.tolist(), 'num_modes': len(f_modes_0), 'num_times': len(tlist)}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
