import json
import sys
import os

# Open direct file descriptor to stdout fd (1) — bypasses sys.stdout redirect
# This ensures NDJSON always goes to real stdout even if sys.stdout is redirected
_ipc_out = os.fdopen(os.dup(1), 'w')


def send(msg: dict):
    line = json.dumps(msg, default=str)
    _ipc_out.write(line + "\n")
    _ipc_out.flush()


def send_pong(request_id: str):
    send({"id": request_id, "type": "pong"})


def send_progress(request_id: str, percent: float):
    send({"id": request_id, "type": "progress", "payload": {"percent": percent}})


def send_result(request_id: str, outputs: dict):
    send({"id": request_id, "type": "result", "payload": {"outputs": outputs}})


def send_error(request_id: str, message: str, traceback: str = ""):
    send({"id": request_id, "type": "error", "payload": {"message": message, "traceback": traceback}})
