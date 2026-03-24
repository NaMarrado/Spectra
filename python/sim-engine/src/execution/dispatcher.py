from ..ipc.message_builder import send_pong, send_error, send_result
from ..plugins.registry import preload_domain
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

    elif msg_type == "load_domain":
        payload = msg.get("payload", {})
        domain = payload.get("domain", "")
        preload_domain(domain)
        send_result(msg_id, {"domain": domain, "status": "loaded"})

    else:
        send_error(msg_id, f"Unknown message type: {msg_type}")
