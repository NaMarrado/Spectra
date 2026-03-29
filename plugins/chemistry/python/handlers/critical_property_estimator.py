from chemicals import third_property


def handle_critical_property_estimator(params, inputs, request_id, log=None):
    compound = inputs.get('molecule', None)
    if not compound:
        raise ValueError('No molecule input connected')

    cas = compound.get('cas', '')
    if not cas:
        raise ValueError('Input molecule has no CAS number')

    target = params.get('target', 'T')
    labels = {'T': 'critical_temperature_K', 'P': 'critical_pressure_Pa', 'V': 'critical_volume_m3mol'}

    if log:
        log.info(f"Estimating {labels[target]} for CAS {cas} (from {compound.get('name', '?')})")
        log.info(f"chemicals.third_property(CASRN='{cas}', {target}=True)")

    result = third_property(
        CASRN=cas,
        T=(target == 'T'),
        P=(target == 'P'),
        V=(target == 'V'),
    )

    if log:
        log.info(f"chemicals.third_property → {labels[target]} = {result}")

    return {'molecule': {**compound, labels[target]: result, 'estimated_property': labels[target]}}
