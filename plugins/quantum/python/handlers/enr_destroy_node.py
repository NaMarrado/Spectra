from qutip import enr_destroy
import numpy as np

def handle_enr_destroy(params, inputs, request_id):
    dims_str = params.get('dims', '2,2')
    dims = [int(x.strip()) for x in dims_str.split(',')]
    excitations = int(params.get('excitations', 2))
    ops = enr_destroy(dims, excitations)
    result = []
    for op in ops:
        result.append({'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()})
    return {'operators': {'type': 'operator_list', 'operators': result, 'count': len(result)}}
