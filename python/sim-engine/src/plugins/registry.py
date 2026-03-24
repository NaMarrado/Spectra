from __future__ import annotations
import importlib
import sys
import os
import time
from typing import Callable, Optional

_handlers: dict[str, Callable] = {}
_lazy_handlers: dict[str, tuple[str, str, str]] = {}  # name → (module_path, function_name, python_dir)
_handler_domains: dict[str, str] = {}
_current_plugin_dir: str = ""


def set_current_plugin_dir(d: str):
    global _current_plugin_dir
    _current_plugin_dir = d


def register_handler(name: str, handler: Callable):
    _handlers[name] = handler


def register_lazy_handler(name: str, module_path: str, function_name: str, domain: str = ""):
    _lazy_handlers[name] = (module_path, function_name, _current_plugin_dir)
    if domain:
        _handler_domains[name] = domain


def get_handler(name: str) -> Optional[Callable]:
    if name in _handlers:
        return _handlers[name]
    if name in _lazy_handlers:
        module_path, func_name, python_dir = _lazy_handlers[name]
        try:
            t0 = time.monotonic()
            # Ensure correct plugin dir is on sys.path and handlers module is clean
            if python_dir and python_dir not in sys.path:
                sys.path.insert(0, python_dir)
            # Remove stale handlers module so import finds the right one
            if "handlers" in sys.modules:
                del sys.modules["handlers"]
            # Also remove the specific submodule if cached from wrong plugin
            if module_path in sys.modules:
                del sys.modules[module_path]
            # Temporarily put plugin dir first
            old_pos = sys.path.index(python_dir) if python_dir in sys.path else -1
            if old_pos > 0:
                sys.path.remove(python_dir)
                sys.path.insert(0, python_dir)
            module = importlib.import_module(module_path)
            handler = getattr(module, func_name)
            _handlers[name] = handler
            del _lazy_handlers[name]
            dt = time.monotonic() - t0
            if dt > 0.5:
                print(f"[Plugin] Lazy import {name} took {dt:.1f}s", file=sys.stderr)
            return handler
        except Exception as e:
            print(f"[Plugin] Failed lazy import {name} from {module_path} (dir={python_dir}): {e}", file=sys.stderr)
            del _lazy_handlers[name]
            return None
    return None


def preload_domain(domain: str):
    t0 = time.monotonic()
    count = 0
    for name in list(_handler_domains.keys()):
        if _handler_domains.get(name) == domain and name in _lazy_handlers:
            get_handler(name)
            count += 1
    dt = time.monotonic() - t0
    print(f"[Plugin] Preloaded domain '{domain}': {count} handlers in {dt:.1f}s", file=sys.stderr)


def discover_plugins(plugins_dir: str):
    if not os.path.exists(plugins_dir):
        return

    for plugin_name in os.listdir(plugins_dir):
        python_dir = os.path.join(plugins_dir, plugin_name, "python")
        if os.path.isdir(python_dir):
            if python_dir not in sys.path:
                sys.path.insert(0, python_dir)
            set_current_plugin_dir(python_dir)
            try:
                if "handlers" in sys.modules:
                    del sys.modules["handlers"]
                importlib.import_module("handlers")
            except ImportError as e:
                print(f"[Plugin] Failed to load {plugin_name}: {e}", file=sys.stderr)
    set_current_plugin_dir("")
