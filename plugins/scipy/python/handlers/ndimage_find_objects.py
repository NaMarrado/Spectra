import numpy as np
from scipy.ndimage import find_objects

def handle_ndimage_find_objects(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    slices = find_objects(arr)

    slices_list = []
    if slices:
        for s in slices:
            if s is not None:
                slice_repr = []
                for slice_obj in s:
                    slice_repr.append({
                        'start': slice_obj.start,
                        'stop': slice_obj.stop,
                        'step': slice_obj.step
                    })
                slices_list.append(slice_repr)
            else:
                slices_list.append(None)

    return {
        'result': {
            'slices': slices_list
        }
    }
