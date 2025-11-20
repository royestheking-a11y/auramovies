#!/bin/bash

# Start AURAMOVIES Backend Server
# This script kills any existing server and starts a fresh one

echo "🔄 Starting AURAMOVIES Backend Server..."
echo ""

# Kill any existing node processes
echo "🧹 Cleaning up old processes..."
pkill -9 -f "node.*server" 2>/dev/null
sleep 2

# Check if port 3001 is free
if lsof -i :3001 > /dev/null 2>&1; then
    echo "⚠️  Port 3001 is still in use. Killing all node processes..."
    pkill -9 -f "node" 2>/dev/null
    sleep 3
fi

# Change to project directory
cd "$(dirname "$0")"

# Start the server
echo "🚀 Starting server on port 3001..."
echo ""
node server/index.js

