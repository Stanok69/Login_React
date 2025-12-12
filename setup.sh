#!/bin/bash

echo "🔧 Setting up Login React App..."
echo ""

# Install root dependencies
echo "📦 Installing backend dependencies..."
cd /workspaces/Login_React

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "Installing packages..."
  npm install 2>&1 | grep -E "(added|up to date|^npm ERR)" || true
else
  echo "Dependencies already installed"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the servers:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd /workspaces/Login_React && npm run server"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd /workspaces/Login_React/my-auth-app && npm start"
echo ""
