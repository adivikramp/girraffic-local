#!/bin/bash
# Start C# Backend API in the background
dotnet /app/api/Girraffic.Api.dll --urls "http://127.0.0.1:5000" &

# Wait for backend to be ready
echo "Waiting for backend API to start..."
for i in {1..10}; do
  if curl -s http://127.0.0.1:5000/health > /dev/null; then
    echo "Backend API is ready!"
    break
  fi
  sleep 1
done

# Start Next.js Frontend in the foreground on the public port
cd /app/app/web
exec npm run start -- -p ${PORT:-8080}
