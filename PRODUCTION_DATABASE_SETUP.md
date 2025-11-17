# Production Database Setup Guide

## Problem
Production database is empty, causing login failures for both admin and users.

## ⚡ Quick Solution (Recommended)

Use Replit's built-in database snapshot feature:

1. **In Replit, click "Tools" → "Database"**
2. **Click "Manage" → "Create Snapshot"** (creates snapshot of dev database)
3. **Switch to "Production" database** (dropdown at top)
4. **Click "Manage" → "Restore from Snapshot"**
5. **Select the snapshot you just created**

✅ Done! Your production database now has all your dev data.

---

## 📋 Manual Solution: Copy Development Database to Production

### Step 1: Export Development Data

Run this command in the Shell:

```bash
cd backend && npm run db:export
```

This creates a file `backend/data-export.json` with all your development data:
- Admin users (your credentials)
- Stages
- System prompts
- Knowledge base
- App settings
- All user data

### Step 2: Switch to Production Database

In Replit:
1. Click on **"Tools"** in the left sidebar
2. Click on **"Database"**  
3. Switch from **"Development"** to **"Production"** database

### Step 3: Push Schema to Production

Run this in Shell (this creates the tables in production):

```bash
cd backend && npm run db:push
```

### Step 4: Import Data to Production

**IMPORTANT**: Make sure you've switched to Production database in Step 2!

Run this command:

```bash
cd backend && npm run db:import
```

This will:
- Clear any existing production data
- Import all data from `data-export.json`
- Including your admin credentials

### Step 5: Verify

After import completes:
1. Refresh your production app
2. Try logging in to admin with: `mahammad_wahab` / `NxtWave5405`
3. Try logging in as a user with any name/phone

---

## Alternative: Manual Setup (if import fails)

### Create Admin User Manually in Production

1. Switch to Production database in Replit
2. Run:
```bash
cd backend && npm run add-admin
```
3. Enter your username and password when prompted

### Seed Basic Data

```bash
cd backend && npm run db:seed
cd backend && npm run db:seed-stages
```

---

## Important Notes

- **Development vs Production**: Development and Production databases are completely separate
- **Data Export File**: The `data-export.json` file contains all your data - keep it safe!
- **Database Schema**: Always run `npm run db:push` first to create tables before importing
