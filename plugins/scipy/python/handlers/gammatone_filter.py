import numpy as np
from scipy.signal import gammatone

def handle_gammatone_filter(params, inputs, request_id):
    freq = params.get('freq', 440)
    ftype = params.get('ftype', 'fir')
    order = params.get('order', 4)
    numtaps = params.get('numtaps', 100)
    fs = params.get('fs', 16000)

    result = gammatone(freq, ftype=ftype, order=order, numtaps=numtaps, fs=fs)

    if ftype == 'iir':
        b, a = result
        return {
            'b': b.tolist(),
            'a': a.tolist()
        }
    else:
        return {
            'coefficients': result.tolist()
        }
