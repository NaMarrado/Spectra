def handle_reaction(params, inputs, request_id):
    reactant_1 = inputs.get('reactant_1', {})
    reactant_2 = inputs.get('reactant_2', {})

    return {
        'reaction': {
            'reactants': [reactant_1, reactant_2],
            'rate_forward': float(params.get('rate_forward', 0.1)),
            'rate_reverse': float(params.get('rate_reverse', 0.01)),
            'activation_energy': float(params.get('activation_energy', 50.0)),
        }
    }
