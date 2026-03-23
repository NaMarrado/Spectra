def handle_math(params, inputs, request_id):
    op = params.get('operation', 'add')

    values = []
    for key in sorted(inputs.keys()):
        if key.startswith('in_') and inputs[key] is not None:
            values.append(float(inputs[key]))

    if len(values) == 0:
        return {'result': 0}

    if op == 'add':
        result = sum(values)
    elif op == 'subtract':
        result = values[0] - sum(values[1:])
    elif op == 'multiply':
        result = 1
        for v in values:
            result *= v
    elif op == 'divide':
        result = values[0]
        for v in values[1:]:
            if v == 0:
                return {'result': 0, 'error': 'Division by zero'}
            result /= v
    else:
        result = values[0]

    return {'result': round(result, 6)}
