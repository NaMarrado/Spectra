import sys
import os
import io

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

_real_stdout = sys.stdout
sys.stdout = sys.stderr

from src.ipc.message_parser import parse_from_buffer
from src.ipc.message_builder import send
from src.execution.dispatcher import dispatch
from src.plugins.registry import discover_plugins


def main():
    project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
    plugins_dir = os.path.join(project_root, "plugins")
    discover_plugins(plugins_dir)

    send({"id": "startup", "type": "ready"})

    stdin = sys.stdin.buffer
    buffer = b''

    while True:
        chunk = stdin.read1(65536) if hasattr(stdin, 'read1') else stdin.read(65536)
        if not chunk:
            break
        buffer += chunk
        messages, buffer = parse_from_buffer(buffer)
        for msg in messages:
            dispatch(msg)


if __name__ == "__main__":
    main()
