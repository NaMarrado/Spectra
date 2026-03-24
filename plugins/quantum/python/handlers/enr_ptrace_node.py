from qutip import Qobj, enr_ptrace
import numpy as np

def handle_enr_ptrace(params, inputs, request_id):
    rho = _d(inputs.get('state', {}))
    sel_str = params.get('sel', '0')
    sel = [int(x.strip()) for x in sel_str.split(',')]
    result = enr_ptrace(rho, sel)
    return {'state': {'type': 'dm', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
