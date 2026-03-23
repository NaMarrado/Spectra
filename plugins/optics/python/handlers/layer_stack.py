def handle_layer_stack(params, inputs, request_id):
    layers = []
    for key in sorted(inputs.keys()):
        if key.startswith('in_') and inputs[key] is not None:
            layers.append(inputs[key])

    return {
        'stack': {
            'layers': layers,
        }
    }
