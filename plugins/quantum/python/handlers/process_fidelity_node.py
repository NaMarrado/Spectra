from qutip import Qobj, process_fidelity
import numpy as np

def handle_process_fidelity(params, inputs, request_id):
    oper = _deserialize(inputs.get('operator', {}))
    target_data = inputs.get('target', {})
    target = _deserialize(target_data) if target_data and 'data_real' in target_data else None
    val = process_fidelity(oper, target)
    return {'value': {'fidelity': float(val)}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
