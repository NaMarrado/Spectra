from qutip import spin_Jz
import numpy as np

def handle_spin_jz(params, inputs, request_id):
    j = float(params.get('j', 0.5))
    op = spin_Jz(j)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
