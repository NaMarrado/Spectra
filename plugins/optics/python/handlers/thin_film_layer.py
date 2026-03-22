def handle_thin_film_layer(params, inputs, request_id):
    material = inputs.get('material', {})
    thickness_nm = float(params.get('thickness_nm', 100))

    return {
        'layer': {
            'material': material,
            'thickness_nm': thickness_nm,
        }
    }
