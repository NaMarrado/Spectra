import numpy as np
from scipy.signal import vectorstrength

def handle_vectorstrength_signal(params, inputs, request_id):
    events_data = inputs.get('events', {})

    events = np.array(events_data.get('data', []))

    period = params.get('period', 1.0)

    strength, phase = vectorstrength(events, period)

    return {
        'strength': float(strength),
        'phase': float(phase)
    }
