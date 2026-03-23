import cupy as cp

GPU_AVAILABLE = True
xp = cp  # Use cupy as the array library — GPU always

def to_gpu(arr):
    return cp.asarray(arr)

def to_cpu(arr):
    return cp.asnumpy(arr) if isinstance(arr, cp.ndarray) else arr
