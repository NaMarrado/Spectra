import sys
import os
import io

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Capture real stdout for NDJSON IPC
_real_stdout = sys.stdout

# Redirect all library prints (Solcore, tmm warnings) to stderr
# so they don't mix with our NDJSON protocol on stdout
sys.stdout = sys.stderr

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
