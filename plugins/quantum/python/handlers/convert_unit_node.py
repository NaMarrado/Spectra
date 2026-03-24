from qutip import convert_unit

def handle_convert_unit(params, inputs, request_id):
    value = float(params.get('value', 1.0))
    orig = params.get('from_unit', 'meV')
    to = params.get('to_unit', 'GHz')
    result = convert_unit(value, orig, to)
    return {'value': {'converted': float(result), 'from': orig, 'to': to}}
