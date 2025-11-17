# 🚀 Production Setup - Fix Login Issues

## Current Problem
**Production logins failing** because production database is empty.

## ✅ Solution: 3 Easy Steps

### Step 1: Create Database Snapshot (in Development)

In your Shell, run:
```bash
./copy-to-production.sh
```

Or manually in Replit UI:
1. Click **"Tools"** → **"Database"** (left sidebar)
2. Make sure you're on **"Development"** database
3. Click **"Manage"** button → **"Create Snapshot"**
4. Give it a name like "dev-data-backup"

### Step 2: Restore to Production

1. In the Database tool, **switch dropdown to "Production"**
2. Click **"Manage"** → **"Restore from Snapshot"**
3. Select the snapshot you just created
4. Click **"Restore"**

⏳ Wait 30-60 seconds for restore to complete

### Step 3: Test Production

Go to your production URL and try:
- **Admin Login**: `mahammad_wahab` / `NxtWave5405`
- **User Login**: Any name and phone number

✅ **It should work now!**

---

## Alternative: Manual Import (if snapshots don't work)

### Export from Development

```bash
cd backend
npm run db:export
```

This creates `backend/data-export.json`

### Switch Database in Replit UI

1. Open **Tools → Database**  
2. Switch from **Development** to **Production**

### Import to Production

```bash
cd backend
npm run db:import
```

---

## What Gets Copied?

- ✅ Admin user (mahammad_wahab)
- ✅ All stages (3 stages)
- ✅ System prompts
- ✅ Knowledge base documents
- ✅ App settings (language: Telugu-English)
- ✅ Stage relationships (prompts, knowledge per stage)

---

## Still Having Issues?

If production login still fails after database copy:

1. Check if production build is deployed:
```bash
npm run build
```

2. Make sure `GEMINI_API_KEY` secret exists in production
   - Go to **Tools → Secrets**
   - Verify `GEMINI_API_KEY` is set

3. Check production logs in the **Console** tab

---

## Need to Create New Admin?

If you want to create a fresh admin in production:

1. Switch to Production database (in Replit UI)
2. Run:
```bash
cd backend && npm run add-admin
```
3. Enter username and password when prompted
