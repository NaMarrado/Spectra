import cupy as cp
import numpy as np
import time

print(f"CuPy: {cp.__version__}")
props = cp.cuda.runtime.getDeviceProperties(0)
print(f"GPU: {props['name']}")
print(f"VRAM: {cp.cuda.runtime.memGetInfo()[1] / 1e9:.1f} GB")

n = 2000
a = np.random.rand(n, n)
start = time.time()
for _ in range(5):
    np.dot(a, a)
cpu = (time.time() - start) / 5

ag = cp.asarray(a)
cp.dot(ag, ag)
cp.cuda.Stream.null.synchronize()
start = time.time()
for _ in range(5):
    cp.dot(ag, ag)
cp.cuda.Stream.null.synchronize()
gpu = (time.time() - start) / 5

print(f"2000x2000 matmul: CPU={cpu*1000:.0f}ms GPU={gpu*1000:.1f}ms Speedup={cpu/gpu:.0f}x")
