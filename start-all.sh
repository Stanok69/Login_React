#!/bin/bash
# This script installs all dependencies and starts both servers

echo "Installing root dependencies..."
cd /workspaces/Login_React
npm install

echo ""
echo "Installing client dependencies..."
cd my-auth-app
npm install

echo ""
echo "Returning to root and starting servers..."
cd /workspaces/Login_React

echo ""
echo "=========================================="
echo "Starting Backend Server on port 5000..."
echo "Starting Frontend Dev Server on port 3000..."
echo "=========================================="
echo ""

npm run dev
