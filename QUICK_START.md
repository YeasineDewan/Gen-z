# Quick Start Guide - Running GEN Z Platform

## Option 1: Run Frontend Only (Simplest)

Since you're on Windows and there may be permission issues with pnpm workspaces, here's the quickest way to get started:

### Step 1: Navigate to Frontend Directory
```powershell
cd "F:\Website Source Codes\Gen z\apps\frontend"
```

### Step 2: Install Dependencies with npm
```powershell
npm install
```

### Step 3: Start Development Server
```powershell
npm run dev
```

The frontend will be available at: **http://localhost:3000**

---

## Option 2: Using pnpm (Full Monorepo)

### Step 1: Create pnpm-workspace.yaml (Already created)

### Step 2: Install Dependencies
```powershell
cd "F:\Website Source Codes\Gen z"
pnpm install
```

**Note:** If you get permission errors on Windows, you may need to run PowerShell as Administrator, or disable symlinks:
```powershell
pnpm install --no-frozen-lockfile
```

### Step 3: Run Frontend
```powershell
pnpm --filter frontend dev
```

---

## Troubleshooting

### Windows Permission Errors
- Run PowerShell as Administrator
- Or use npm instead of pnpm for now
- Or configure pnpm to not use symlinks

### Port Already in Use
If port 3000 is busy:
```powershell
# In frontend directory
npm run dev -- --port 3001
```

---

## What to Expect

Once running, you should see:
- Homepage with hero section
- Featured collections
- Featured products
- Working navigation

The site is fully functional but will need backend API connection for actual data.

