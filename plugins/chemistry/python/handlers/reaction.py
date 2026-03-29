def handle_reaction(params, inputs, request_id, log=None):
    reactants_input = inputs.get('reactants', {})
    products_input = inputs.get('products', {})

    if isinstance(reactants_input, dict):
        reactants = reactants_input.get('species_list', [])
    elif isinstance(reactants_input, list):
        reactants = reactants_input
    else:
        reactants = []

    if isinstance(products_input, dict):
        products = products_input.get('species_list', [])
    elif isinstance(products_input, list):
        products = products_input
    else:
        products = []

    rate_forward = float(params.get('rate_forward', 0.1))
    rate_reverse = float(params.get('rate_reverse', 0.01))
    activation_energy = float(params.get('activation_energy', 50.0))

    if log:
        log.info(f"Reactants: {len(reactants)} species")
        for r in reactants:
            log.info(f"  {r.get('formula', '?')} — stoich={r.get('stoichiometry', 1)}, ΔHf={r.get('delta_Hf', 'N/A')} kJ/mol")
        log.info(f"Products: {len(products)} species")
        for p in products:
            log.info(f"  {p.get('formula', '?')} — stoich={p.get('stoichiometry', 1)}, ΔHf={p.get('delta_Hf', 'N/A')} kJ/mol")
        log.info(f"Rate constants: k_fwd={rate_forward}, k_rev={rate_reverse}, Ea={activation_energy} kJ/mol")

    return {
        'reaction': {
            'reactants': reactants,
            'products': products,
            'rate_forward': rate_forward,
            'rate_reverse': rate_reverse,
            'activation_energy': activation_energy,
        }
    }
