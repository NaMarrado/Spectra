import time
import traceback
from ..plugins.registry import get_handler
from ..ipc.message_builder import send_result, send_error, send_progress, send_log, NodeLogger


def _summarize(value):
    if value is None:
        return 'None'
    if isinstance(value, dict):
        keys = list(value.keys())
        return f'dict({len(keys)} keys: {", ".join(keys[:8])}{"..." if len(keys) > 8 else ""})'
    if isinstance(value, list):
        return f'list[{len(value)}]'
    if isinstance(value, (int, float, bool)):
        return str(value)
    if isinstance(value, str):
        return f'"{value[:60]}{"..." if len(value) > 60 else ""}"'
    return type(value).__name__


def execute_node(request_id: str, handler_name: str, params: dict, inputs: dict):
    handler = get_handler(handler_name)
    log = NodeLogger(request_id)

    if handler is None:
        send_error(request_id, f"Handler not found: {handler_name}")
        return

    log.info(f"▶ {handler_name}", {
        "params": {k: _summarize(v) for k, v in params.items()},
        "inputs": {k: _summarize(v) for k, v in inputs.items()} if inputs else {},
    })

    try:
        send_progress(request_id, 10)
        t0 = time.perf_counter()
        try:
            result = handler(params=params, inputs=inputs, request_id=request_id, log=log)
        except TypeError:
            result = handler(params=params, inputs=inputs, request_id=request_id)
        elapsed_ms = (time.perf_counter() - t0) * 1000
        send_progress(request_id, 100)

        log.info(f"✓ {handler_name} — {elapsed_ms:.1f}ms", {
            "outputs": {k: _summarize(v) for k, v in result.items()} if isinstance(result, dict) else _summarize(result),
        })

        send_result(request_id, result)
    except Exception as e:
        log.error(f"✗ {handler_name} — {e}", {"traceback": traceback.format_exc()})
        send_error(request_id, str(e), traceback.format_exc())
