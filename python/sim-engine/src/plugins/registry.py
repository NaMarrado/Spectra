from __future__ import annotations
import importlib
import sys
import os
from typing import Callable, Optional

_handlers: dict[str, Callable] = {}


def register_handler(name: str, handler: Callable):
    _handlers[name] = handler


def get_handler(name: str) -> Optional[Callable]:
    return _handlers.get(name)


def discover_plugins(plugins_dir: str):
    if not os.path.exists(plugins_dir):
        return

    for plugin_name in os.listdir(plugins_dir):
        python_dir = os.path.join(plugins_dir, plugin_name, "python")
        if os.path.isdir(python_dir):
            if python_dir not in sys.path:
                sys.path.insert(0, python_dir)
            try:
                importlib.import_module("handlers")
            except ImportError:
                pass
