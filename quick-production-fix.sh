#!/bin/bash
echo "========================================="
echo "  Quick Production Database Fix"
echo "========================================="
echo ""
echo "This will:"
echo "1. Export your development database"
echo "2. Show you how to import to production"
echo ""
echo "Starting export..."
cd backend && npm run db:export

if [ $? -eq 0 ]; then
  echo ""
  echo "✅ Export complete!"
  echo ""
  echo "📋 NEXT STEPS:"
  echo "----------------------------------------"
  echo "1. In Replit UI, click 'Tools' → 'Database'"
  echo "2. Switch dropdown to 'Production' database"
  echo "3. Run: cd backend && npm run db:import"
  echo ""
  echo "Then try logging in to production!"
else
  echo ""
  echo "❌ Export failed."
  echo ""
  echo "Alternative: Use Replit's snapshot feature:"
  echo "1. Tools → Database → Manage → Create Snapshot"
  echo "2. Switch to Production database"
  echo "3. Manage → Restore from Snapshot"
fi
