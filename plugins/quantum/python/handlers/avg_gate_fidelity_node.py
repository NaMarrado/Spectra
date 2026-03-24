from qutip import Qobj, average_gate_fidelity
import numpy as np

def handle_avg_gate_fidelity(params, inputs, request_id):
    oper = _deserialize(inputs.get('operator', {}))
    target_data = inputs.get('target', {})
    target = _deserialize(target_data) if target_data and 'data_real' in target_data else None
    val = average_gate_fidelity(oper, target)
    return {'value': {'fidelity': float(val)}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
