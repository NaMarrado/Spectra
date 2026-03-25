import numpy as np
from scipy.signal import remez

def handle_remez_filter(params, inputs, request_id):
    numtaps = params.get('numtaps', 51)
    bands_json = params.get('bands_json', [0, 0.5, 1])
    desired_json = params.get('desired_json', [1, 0])
    fs = params.get('fs', 1.0)

    bands = np.array(bands_json) / fs
    desired = np.array(desired_json)

    h = remez(numtaps, bands, desired)

    return {
        'coefficients': h.tolist(),
        'numtaps': int(numtaps)
    }
