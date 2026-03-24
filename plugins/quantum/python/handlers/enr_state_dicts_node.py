from qutip import enr_state_dictionaries

def handle_enr_state_dicts(params, inputs, request_id):
    dims_str = params.get('dims', '2,2')
    dims = [int(x.strip()) for x in dims_str.split(',')]
    excitations = int(params.get('excitations', 2))
    nstates, state2idx, idx2state = enr_state_dictionaries(dims, excitations)
    return {'value': {'nstates': nstates, 'state2idx': {str(k): v for k, v in state2idx.items()}, 'idx2state': {str(k): list(v) for k, v in idx2state.items()}}}
