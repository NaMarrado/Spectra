import numpy as np
from scipy.signal import bode, TransferFunction

def handle_bode_response(params, inputs, request_id):
    num_data = inputs.get('system_num', {})
    den_data = inputs.get('system_den', {})

    num = np.array(num_data.get('data', []))
    den = np.array(den_data.get('data', []))

    n_freqs = params.get('n_freqs', 200)

    system = TransferFunction(num, den)
    w = np.logspace(-2, 2, n_freqs)

    w_out, mag, phase = bode(system, w)

    return {
        'frequencies': w_out.tolist(),
        'magnitude_db': mag.tolist(),
        'phase_deg': phase.tolist()
    }
