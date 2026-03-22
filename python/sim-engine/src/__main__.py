import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from src.ipc.message_parser import parse_message
from src.ipc.message_builder import send
from src.execution.dispatcher import dispatch
from src.plugins.registry import discover_plugins

def main():
    project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
    plugins_dir = os.path.join(project_root, "plugins")
    discover_plugins(plugins_dir)

    send({"id": "startup", "type": "ready"})

    for line in sys.stdin:
        msg = parse_message(line)
        if msg is None:
            continue
        dispatch(msg)


if __name__ == "__main__":
    main()
