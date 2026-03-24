from qutip.core.gates import qubit_clifford_group
import numpy as np

def handle_clifford_group(params, inputs, request_id):
    gates = qubit_clifford_group()
    result = []
    for g in gates:
        result.append({'dims': g.dims, 'shape': list(g.shape), 'data_real': np.real(g.full()).tolist(), 'data_imag': np.imag(g.full()).tolist()})
    return {'operators': {'type': 'gate_list', 'operators': result, 'count': len(result)}}
