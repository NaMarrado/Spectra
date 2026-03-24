from qutip import Qobj, sigmax, sigmay, sigmaz, qeye
from qutip.core.gates import (hadamard_transform, rx, ry, rz, cnot, swap, toffoli, phasegate, snot,
    fredkin, cy_gate, cz_gate, cs_gate, ct_gate, s_gate, t_gate, iswap, sqrtiswap,
    sqrtnot, sqrtswap, swapalpha, berkeley, molmer_sorensen, globalphase, qrot, cphase, csign)
import numpy as np

SINGLE_GATES = {
    'hadamard': lambda _a: hadamard_transform(1),
    'pauli_x': lambda _a: sigmax(),
    'pauli_y': lambda _a: sigmay(),
    'pauli_z': lambda _a: sigmaz(),
    'phase': lambda a: phasegate(a),
    's_gate': lambda _a: s_gate(),
    't_gate': lambda _a: t_gate(),
    'rx': lambda a: rx(a),
    'ry': lambda a: ry(a),
    'rz': lambda a: rz(a),
    'snot': lambda _a: snot(),
    'sqrtnot': lambda _a: sqrtnot(),
    'globalphase': lambda a: globalphase(a),
    'qrot': lambda a: qrot(a, 0),
    'identity': lambda _a: qeye(2),
}

MULTI_GATES = {
    'cnot': lambda: cnot(),
    'swap': lambda: swap(),
    'toffoli': lambda: toffoli(),
    'fredkin': lambda: fredkin(),
    'iswap': lambda: iswap(),
    'sqrtiswap': lambda: sqrtiswap(),
    'sqrtswap': lambda: sqrtswap(),
    'berkeley': lambda: berkeley(),
    'molmer_sorensen': lambda: molmer_sorensen(np.pi / 2),
    'cy_gate': lambda: cy_gate(),
    'cz_gate': lambda: cz_gate(),
    'cs_gate': lambda: cs_gate(),
    'ct_gate': lambda: ct_gate(),
    'cphase': lambda: cphase(np.pi / 4),
    'csign': lambda: csign(),
}

PARAM_GATES = {
    'swapalpha': lambda a: swapalpha(a),
}


def handle_gate(params, inputs, request_id):
    state_data = inputs.get('state', {})
    gate_type = params.get('gate_type', 'hadamard')
    angle = float(params.get('angle', np.pi / 2))

    state = _deserialize_qobj(state_data)

    if gate_type in SINGLE_GATES:
        gate = SINGLE_GATES[gate_type](angle)
    elif gate_type in MULTI_GATES:
        gate = MULTI_GATES[gate_type]()
    elif gate_type in PARAM_GATES:
        gate = PARAM_GATES[gate_type](angle)
    else:
        raise ValueError(f'Unknown gate: {gate_type}')

    result = gate * state

    return {
        'state': {
            'type': 'ket' if result.isket else 'dm',
            'dims': result.dims,
            'shape': list(result.shape),
            'data_real': np.real(result.full()).tolist(),
            'data_imag': np.imag(result.full()).tolist(),
            'gate_applied': gate_type,
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
