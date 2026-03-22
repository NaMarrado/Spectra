import traceback
from ..plugins.registry import get_handler
from ..ipc.message_builder import send_result, send_error, send_progress


def execute_node(request_id: str, handler_name: str, params: dict, inputs: dict):
    handler = get_handler(handler_name)

    if handler is None:
        send_error(request_id, f"Handler not found: {handler_name}")
        return

    try:
        send_progress(request_id, 10)
        result = handler(params=params, inputs=inputs, request_id=request_id)
        send_progress(request_id, 100)
        send_result(request_id, result)
    except Exception as e:
        send_error(request_id, str(e), traceback.format_exc())
