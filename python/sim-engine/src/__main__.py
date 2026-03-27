import sys
import os
import select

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

    fd = sys.stdin.buffer.fileno()
    buf = b''

    while True:
        chunk = os.read(fd, 65536)
        if not chunk:
            break
        buf += chunk
        messages, buf = parse_from_buffer(buf)
        for msg in messages:
            dispatch(msg)


if __name__ == "__main__":
    main()
