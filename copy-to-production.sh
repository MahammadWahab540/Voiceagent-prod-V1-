#!/bin/bash

echo "=================================================="
echo "  Copy Development Database to Production"
echo "=================================================="
echo ""
echo "This script will help you copy your development"
echo "database (admin users, stages, prompts, etc.) to"
echo "production."
echo ""
echo "IMPORTANT:"
echo "1. This runs in DEVELOPMENT environment"
echo "2. After export, you must manually import to production"
echo ""
echo "Step 1: Exporting development data..."
echo "----------------------------------------"

cd backend

# Export using SQL
npm run db:export

if [ -f "data-export.json" ]; then
  echo ""
  echo "✅ Export successful!"
  echo "   File location: backend/data-export.json"
  echo ""
  echo "Step 2: Setup Production Database"
  echo "----------------------------------------"
  echo ""
  echo "Now follow these steps:"
  echo ""
  echo "1. In Replit, open the Database tool (left sidebar)"
  echo "2. Switch to PRODUCTION database"
  echo "3. Run in Shell:"
  echo "     cd backend && npm run db:import"
  echo ""
  echo "This will copy all your data to production!"
  echo ""
else
  echo ""
  echo "❌ Export failed. Trying alternative method..."
  echo ""
fi
