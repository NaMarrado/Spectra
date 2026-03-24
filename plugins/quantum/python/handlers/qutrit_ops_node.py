from qutip import qutrit_ops
import numpy as np

def handle_qutrit_ops(params, inputs, request_id):
    ops = qutrit_ops()
    result = []
    for op in ops:
        result.append({'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()})
    return {'operators': {'type': 'operator_list', 'operators': result, 'count': len(result)}}
