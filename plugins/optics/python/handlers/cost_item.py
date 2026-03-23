def handle_cost_item(params, inputs, request_id):
    name = params.get('name', 'Cost')
    amount = float(params.get('amount', 0))
    frequency = params.get('frequency', 'one-time')

    if frequency == 'one-time':
        upfront = amount
        yearly_cost = 0
    elif frequency == 'yearly':
        upfront = 0
        yearly_cost = amount
    elif frequency == 'monthly':
        upfront = 0
        yearly_cost = amount * 12
    else:
        upfront = amount
        yearly_cost = 0

    return {
        'cost_item': {
            'name': name,
            'amount': amount,
            'frequency': frequency,
            'upfront': upfront,
            'yearly_cost': yearly_cost,
        }
    }
