import sys
import os
import struct
import cbor2
import numpy as np

_ipc_out = os.fdopen(os.dup(1), 'wb')

BINARY_HEADER = b'\x00CBOR'

NUMPY_DTYPE_TO_CBOR_TAG = {
    np.dtype('float64'): 82,
    np.dtype('float32'): 86,
    np.dtype('uint8'): 64,
    np.dtype('uint16'): 69,
    np.dtype('uint32'): 70,
    np.dtype('uint64'): 71,
    np.dtype('int8'): 72,
    np.dtype('int16'): 77,
    np.dtype('int32'): 78,
    np.dtype('int64'): 79,
}


def _default_encoder(encoder, value):
    if isinstance(value, np.ndarray):
        if np.issubdtype(value.dtype, np.complexfloating):
            encoder.encode(cbor2.CBORTag(30, {
                're': cbor2.CBORTag(82, value.real.astype(np.float64).tobytes()),
                'im': cbor2.CBORTag(82, value.imag.astype(np.float64).tobytes()),
                'shape': list(value.shape),
            }))
        else:
            flat = np.ascontiguousarray(value).flatten()
            tag = NUMPY_DTYPE_TO_CBOR_TAG.get(flat.dtype)
            if tag is None:
                raise TypeError(f"Unsupported numpy dtype for CBOR serialization: {flat.dtype}")
            encoder.encode(cbor2.CBORTag(tag, flat.tobytes()))
        return

    if isinstance(value, (np.complexfloating, complex)):
        encoder.encode(cbor2.CBORTag(30, [float(value.real), float(value.imag)]))
        return

    if isinstance(value, np.floating):
        encoder.encode(float(value))
        return

    if isinstance(value, np.integer):
        encoder.encode(int(value))
        return

    if isinstance(value, np.bool_):
        encoder.encode(bool(value))
        return

    encoder.encode(str(value))


def send(msg: dict):
    packed = cbor2.dumps(msg, default=_default_encoder)
    _ipc_out.write(BINARY_HEADER)
    _ipc_out.write(struct.pack('>I', len(packed)))
    _ipc_out.write(packed)
    _ipc_out.flush()


def send_pong(request_id: str):
    send({"id": request_id, "type": "pong"})


def send_progress(request_id: str, percent: float):
    send({"id": request_id, "type": "progress", "payload": {"percent": percent}})


def send_result(request_id: str, outputs: dict):
    send({"id": request_id, "type": "result", "payload": {"outputs": outputs}})


def send_log(request_id: str, level: str, message: str, data: dict = None):
    import time
    send({"id": request_id, "type": "log", "payload": {
        "level": level,
        "message": message,
        "data": data or {},
        "timestamp": time.time(),
    }})


class NodeLogger:
    def __init__(self, request_id: str):
        self._rid = request_id

    def info(self, message: str, data: dict = None):
        send_log(self._rid, "info", message, data)

    def warn(self, message: str, data: dict = None):
        send_log(self._rid, "warn", message, data)

    def error(self, message: str, data: dict = None):
        send_log(self._rid, "error", message, data)

    def debug(self, message: str, data: dict = None):
        send_log(self._rid, "debug", message, data)


def send_error(request_id: str, message: str, traceback: str = ""):
    send({"id": request_id, "type": "error", "payload": {"message": message, "traceback": traceback}})
