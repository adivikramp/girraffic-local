#!/bin/bash

# Configuration
API_DIR="Girraffic.Api"
WEB_DIR="app/web"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}=========================================${NC}"
echo -e "${GREEN}      Starting Girraffic Local Servers   ${NC}"
echo -e "${GREEN}=========================================${NC}"

# Function to free a port if it's in use
free_port() {
    local port=$1
    # Find PIDs using the port (works on macOS and Linux)
    local pids=$(lsof -t -i:$port)
    if [ ! -z "$pids" ]; then
        echo -e "${YELLOW}Port $port is in use. Cleaning up process(es): $pids${NC}"
        echo "$pids" | xargs kill -9 2>/dev/null
    fi
}

# Function to clean up processes on exit
cleanup() {
    echo -e "\n${YELLOW}Stopping all services...${NC}"
    # Kill background jobs of this shell session
    kill $(jobs -p) 2>/dev/null
    # Ensure ports are completely freed (in case dotnet watch spawned orphaned children)
    free_port 5287
    free_port 3000
    exit 0
}

# Trap Ctrl+C (SIGINT) and SIGTERM
trap cleanup SIGINT SIGTERM

# Free ports beforehand to ensure clean startup
free_port 5287
free_port 3000

# Check dependencies
if ! command -v dotnet &> /dev/null; then
    echo -e "${RED}Error: 'dotnet' command not found. Please install the .NET SDK.${NC}"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: 'npm' command not found. Please install Node.js/npm.${NC}"
    exit 1
fi

# Start .NET API in the background with watch mode
echo -e "${BLUE}[API]${NC} Starting .NET backend in watch mode..."
dotnet watch run --project "$API_DIR/Girraffic.Api.csproj" --launch-profile http &

# Give the backend a quick second to print initial logs or set up
sleep 1

# Start Next.js Frontend in the background
echo -e "${GREEN}[WEB]${NC} Checking Next.js dependencies..."
if [ ! -d "$WEB_DIR/node_modules" ]; then
    echo -e "${YELLOW}[WEB] node_modules not found. Installing dependencies...${NC}"
    (cd "$WEB_DIR" && npm install)
fi

echo -e "${GREEN}[WEB]${NC} Starting Next.js frontend..."
(cd "$WEB_DIR" && npm run dev) &

echo -e "${YELLOW}Both services are starting! Press Ctrl+C to stop both.${NC}"
echo -e "${BLUE}[API]${NC} Endpoint: http://localhost:5287"
echo -e "${GREEN}[WEB]${NC} Endpoint: http://localhost:3000"
echo -e "-----------------------------------------"

# Wait for background jobs to finish
wait
