from qutip import enr_thermal_dm
import numpy as np

def handle_enr_thermal_dm(params, inputs, request_id):
    dims_str = params.get('dims', '2,2')
    dims = [int(x.strip()) for x in dims_str.split(',')]
    excitations = int(params.get('excitations', 2))
    n = float(params.get('n', 1.0))
    result = enr_thermal_dm(dims, excitations, n)
    return {'state': {'type': 'dm', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}
