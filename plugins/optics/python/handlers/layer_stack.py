def handle_layer_stack(params, inputs, request_id):
    layers = []
    for i in range(1, 6):
        layer = inputs.get(f'layer_{i}')
        if layer:
            layers.append(layer)

    return {
        'stack': {
            'layers': layers,
        }
    }
