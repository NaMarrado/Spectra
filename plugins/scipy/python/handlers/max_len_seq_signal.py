import numpy as np
from scipy.signal import max_len_seq

def handle_max_len_seq_signal(params, inputs, request_id):
    nbits = params.get('nbits', 5)
    state_json = params.get('state_json', None)
    length = params.get('length', None)
    taps_json = params.get('taps_json', None)

    state = np.array(state_json) if state_json else None
    taps = np.array(taps_json) if taps_json else None

    if length and length > 0:
        seq, state_out = max_len_seq(nbits, state=state, length=length, taps=taps)
    else:
        seq, state_out = max_len_seq(nbits, state=state, taps=taps)

    return {
        'sequence': seq.tolist(),
        'state': state_out.tolist()
    }
