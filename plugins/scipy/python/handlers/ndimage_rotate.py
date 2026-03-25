import numpy as np
from scipy.ndimage import rotate

def handle_ndimage_rotate(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    angle = float(params.get('angle', 45))
    axes_str = params.get('axes', '(0, 1)')
    axes = eval(axes_str)
    reshape = params.get('reshape', True)
    if isinstance(reshape, str):
        reshape = reshape.lower() == 'true'
    order = int(params.get('order', 3))

    result = rotate(arr, angle, axes=axes, reshape=reshape, order=order)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
