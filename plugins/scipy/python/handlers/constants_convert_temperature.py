from scipy.constants import convert_temperature

def handler(value, from_scale, to_scale):
    """
    scipy.constants.convert_temperature - Convert temperature between scales
    Params: value, from_scale (Celsius|Fahrenheit|Kelvin|Rankine), to_scale
    Returns: value
    """
    result = convert_temperature(value, from_scale, to_scale)

    return {
        "value": float(result)
    }
