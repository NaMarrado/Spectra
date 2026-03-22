def handle_spectrum_plot(params, inputs, request_id):
    data = inputs.get('data', {})
    spectrum = data.get('spectrum', [])

    return {
        'spectrum': spectrum,
    }
