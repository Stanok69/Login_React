#!/bin/bash

echo "╔════════════════════════════════════════════════╗"
echo "║  React Authentication App - Quick Start        ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

cd /workspaces/Login_React

echo "📦 Installing root dependencies..."
npm install > /dev/null 2>&1

echo "📦 Installing frontend dependencies..."
cd my-auth-app
npm install > /dev/null 2>&1
cd ..

echo ""
echo "✅ Dependencies installed!"
echo ""
echo "╔════════════════════════════════════════════════╗"
echo "║  Starting servers...                           ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
echo "🚀 Backend: http://localhost:5000"
echo "🚀 Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

npm run dev
