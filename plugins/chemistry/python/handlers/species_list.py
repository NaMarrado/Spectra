def handle_species_list(params, inputs, request_id, log=None):
    stoich_str = params.get('stoichiometry', '1')
    coefficients = [float(c.strip()) for c in str(stoich_str).split(',') if c.strip()]
    phases_str = params.get('phases', 'gas')
    phases = [p.strip().lower() for p in str(phases_str).split(',') if p.strip()]

    if log:
        log.info(f"Stoichiometry coefficients: {coefficients}")
        log.info(f"Phases: {phases}")

    species = []
    idx = 0
    for key in sorted(inputs.keys()):
        if key.startswith('in_') and inputs[key] is not None:
            stoich = coefficients[idx] if idx < len(coefficients) else 1.0
            phase = phases[idx] if idx < len(phases) else phases[-1] if phases else 'gas'
            mol = inputs[key]
            species.append({**mol, 'stoichiometry': stoich, 'phase': phase})
            if log:
                log.info(f"  {key}: {mol.get('formula', mol.get('name', '?'))} × {stoich} ({phase})")
            idx += 1

    if log:
        log.info(f"Species list: {len(species)} molecules")

    return {'species_list': species}
