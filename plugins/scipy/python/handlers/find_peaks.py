import numpy as np
from scipy.signal import find_peaks


def handle_find_peaks(params, inputs, request_id):
    data = inputs.get('data', {})
    signal = np.array(data.get('data', []))

    kwargs = {}
    if params.get('height') is not None:
        kwargs['height'] = float(params.get('height'))
    if params.get('distance') is not None:
        kwargs['distance'] = float(params.get('distance'))
    if params.get('prominence') is not None:
        kwargs['prominence'] = float(params.get('prominence'))

    peaks, properties = find_peaks(signal, **kwargs)

    result = {
        'peaks': peaks.tolist(),
        'count': int(len(peaks))
    }

    if 'peak_heights' in properties:
        result['heights'] = properties['peak_heights'].tolist()

    return {'result': result}
