def handle_spectrum_plot(params, inputs, request_id):
    data = inputs.get('data', {})

    # Try to find spectrum data in multiple places
    spectrum = []
    if isinstance(data, list):
        spectrum = data
    elif isinstance(data, dict):
        if 'spectrum' in data:
            spectrum = data['spectrum']
        elif 'wavelengths' in data and 'values' in data:
            # TMM solver absorption output format
            wl = data['wavelengths']
            vals = data['values']
            spectrum = [{'wavelength': wl[i], 'absorption': vals[i] * 100, 'reflection': 0} for i in range(len(wl))]

    return {
        'spectrum': spectrum if isinstance(spectrum, list) else [],
    }
