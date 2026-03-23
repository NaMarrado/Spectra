def handle_scale(params, inputs, request_id):
    value = inputs.get('value', {})
    multiplier = float(params.get('multiplier', 1))
    label = params.get('label', '')

    if isinstance(value, (int, float)):
        return {'scaled': round(value * multiplier, 6)}

    if isinstance(value, dict):
        scaled = deep_multiply(value, multiplier)
        if label:
            scaled['_scale_label'] = label
            scaled['_scale_multiplier'] = multiplier
        return {'scaled': scaled}

    return {'scaled': value}


def deep_multiply(obj, multiplier):
    if isinstance(obj, (int, float)):
        return round(obj * multiplier, 6)
    if isinstance(obj, dict):
        return {k: deep_multiply(v, multiplier) if k != '_scale_label' else v for k, v in obj.items()}
    if isinstance(obj, list):
        return [deep_multiply(item, multiplier) for item in obj]
    return obj
