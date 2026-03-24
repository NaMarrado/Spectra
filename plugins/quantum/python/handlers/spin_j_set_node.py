from qutip import spin_J_set
import numpy as np

def handle_spin_j_set(params, inputs, request_id):
    j = float(params.get('j', 0.5))
    Jx, Jy, Jz = spin_J_set(j)
    def ser(op): return {'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}
    return {'operators': {'Jx': ser(Jx), 'Jy': ser(Jy), 'Jz': ser(Jz)}}
