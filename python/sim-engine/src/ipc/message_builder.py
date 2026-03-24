import json
import sys
import os
import struct

try:
    import msgpack
    HAS_MSGPACK = True
except ImportError:
    HAS_MSGPACK = False

_ipc_out = os.fdopen(os.dup(1), 'wb')

BINARY_HEADER = b'\x00MSPK'
SIZE_THRESHOLD = 4096


def send(msg: dict):
    json_line = json.dumps(msg, default=str)
    if HAS_MSGPACK and len(json_line) > SIZE_THRESHOLD:
        packed = msgpack.packb(msg, default=str, use_bin_type=True)
        _ipc_out.write(BINARY_HEADER)
        _ipc_out.write(struct.pack('>I', len(packed)))
        _ipc_out.write(packed)
        _ipc_out.flush()
    else:
        _ipc_out.write((json_line + "\n").encode('utf-8'))
        _ipc_out.flush()


def send_pong(request_id: str):
    send({"id": request_id, "type": "pong"})


def send_progress(request_id: str, percent: float):
    send({"id": request_id, "type": "progress", "payload": {"percent": percent}})


def send_result(request_id: str, outputs: dict):
    send({"id": request_id, "type": "result", "payload": {"outputs": outputs}})


def send_error(request_id: str, message: str, traceback: str = ""):
    send({"id": request_id, "type": "error", "payload": {"message": message, "traceback": traceback}})
