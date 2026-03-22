from ..ipc.message_builder import send_pong, send_error
from .worker import execute_node


def dispatch(msg: dict):
    msg_type = msg.get("type")
    msg_id = msg.get("id", "unknown")

    if msg_type == "ping":
        send_pong(msg_id)

    elif msg_type == "execute_node":
        payload = msg.get("payload", {})
        execute_node(
            request_id=msg_id,
            handler_name=payload.get("handler", ""),
            params=payload.get("params", {}),
            inputs=payload.get("inputs", {}),
        )

    else:
        send_error(msg_id, f"Unknown message type: {msg_type}")
