import json
import sys


def send(msg: dict):
    line = json.dumps(msg, default=str)
    sys.stdout.write(line + "\n")
    sys.stdout.flush()


def send_pong(request_id: str):
    send({"id": request_id, "type": "pong"})


def send_progress(request_id: str, percent: float):
    send({"id": request_id, "type": "progress", "payload": {"percent": percent}})


def send_result(request_id: str, outputs: dict):
    send({"id": request_id, "type": "result", "payload": {"outputs": outputs}})


def send_error(request_id: str, message: str, traceback: str = ""):
    send({"id": request_id, "type": "error", "payload": {"message": message, "traceback": traceback}})
