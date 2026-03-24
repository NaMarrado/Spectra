from qutip import spectrum_correlation_fft
import numpy as np

def handle_spectrum_fft(params, inputs, request_id):
    corr_data = inputs.get('correlation', {})
    tlist = np.array(corr_data.get('taulist', corr_data.get('tlist', [])))
    y_real = np.array(corr_data.get('real', []))
    y_imag = np.array(corr_data.get('imag', np.zeros_like(y_real)))
    y = y_real + 1j * y_imag
    wlist, spec = spectrum_correlation_fft(tlist, y)
    return {'spectrum_result': {'type': 'fft_spectrum', 'wlist': wlist.tolist(), 'spectrum': np.real(spec).tolist()}}
