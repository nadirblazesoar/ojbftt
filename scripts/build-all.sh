#!/bin/bash
# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
# Build all packages in the monorepo

set -e

echo "🔨 Building all packages..."

# Build in dependency order
pnpm -r build

echo "✅ All packages built successfully!"
