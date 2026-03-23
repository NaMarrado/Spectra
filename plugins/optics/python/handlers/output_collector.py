DETECTORS = {
    "spectrum": lambda v: isinstance(v, list) and len(v) > 0 and isinstance(v[0], dict) and "wavelength" in v[0],
    "electrical": lambda v: isinstance(v, dict) and "efficiency_pct" in v and "power_W_m2" in v,
    "profitability": lambda v: isinstance(v, dict) and "lifetime_profit" in v and "total_upfront" in v,
    "cost": lambda v: isinstance(v, dict) and "yearly_revenue" in v and "currency" in v and "lifetime_profit" not in v,
    "image": lambda v: isinstance(v, dict) and "base64" in v and "mime" in v,
}


def detect_type(value):
    for name, check in DETECTORS.items():
        try:
            if check(value):
                return name
        except Exception:
            pass
    return None


def handle_output_collector(params, inputs, request_id):
    result = {}

    for input_key, value in inputs.items():
        if value is None:
            continue

        detected = detect_type(value)
        if detected:
            if detected == "spectrum":
                result.setdefault("spectrum", []).extend(value)
            else:
                result[detected] = value
            continue

        if isinstance(value, dict):
            for sub_key, sub_val in value.items():
                sub_detected = detect_type(sub_val)
                if sub_detected:
                    if sub_detected == "spectrum":
                        result.setdefault("spectrum", []).extend(sub_val)
                    else:
                        result[sub_detected] = sub_val

    return result
