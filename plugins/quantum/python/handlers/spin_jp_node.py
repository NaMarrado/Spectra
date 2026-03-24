from qutip import spin_Jp
import numpy as np

def handle_spin_jp(params, inputs, request_id):
    j = float(params.get('j', 0.5))
    op = spin_Jp(j)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
