#!/bin/bash
taskkill //F //IM wsl.exe 2>/dev/null
taskkill //F //IM electron.exe 2>/dev/null
taskkill //F //IM node.exe 2>/dev/null
sleep 2

cd "$(dirname "$0")/../apps/ui" && npx vite --host &
sleep 3
cd "$(dirname "$0")/../apps/desktop" && npx electron src/main/app-lifecycle.js &

echo "Waiting for API..."
for i in {1..30}; do
    if curl -s http://127.0.0.1:3777/api/status > /dev/null 2>&1; then
        echo "Spectra ready!"
        exit 0
    fi
    sleep 1
done
echo "Timeout - API not responding"
