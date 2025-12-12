# Troubleshooting: Signup Failed

## The Problem
If you see "Signup failed" or "Login failed", it means the **backend server is not responding**.

## Why This Happens
The frontend tries to reach the backend API at `http://localhost:5000`, but the server isn't running.

---

## Solution: Start the Backend Server FIRST

### Step 1: Kill any existing processes on ports 3000 and 5000
```bash
# Kill port 5000 (backend)
lsof -ti:5000 | xargs kill -9 2>/dev/null || true

# Kill port 3000 (frontend)
lsof -ti:3000 | xargs kill -9 2>/dev/null || true
```

### Step 2: Open Terminal 1 - Start Backend
```bash
cd /workspaces/Login_React
npm install
npm run server
```

You should see:
```
========================================
🚀 Server running on http://localhost:5000
========================================

Available endpoints:
  GET  /health
  POST /api/signup
  POST /api/login
  GET  /api/protected (requires token)
```

**Wait until you see this message before proceeding to Terminal 2!**

### Step 3: Open Terminal 2 - Start Frontend
```bash
cd /workspaces/Login_React/my-auth-app
npm install
npm start
```

You should see:
```
Compiled successfully!

You can now view my-auth-app in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

---

## Testing Signup

1. Go to `http://localhost:3000`
2. Click "Sign up here"
3. Enter:
   - Email: `test@example.com`
   - Password: `password123` (min 8 chars)
   - Confirm: `password123`
4. Click "Sign Up"

### If it works:
✅ You'll be logged in and redirected to `/dashboard`

### If it fails:
❌ You'll see an error message

Check your **browser console** (F12 → Console tab) for detailed error info.

---

## Common Issues & Fixes

### Issue: "Signup failed. Is the backend server running on port 5000?"
**Solution:** Make sure Terminal 1 is running and showing the "🚀 Server running" message

### Issue: "Email already registered"
**Solution:** Use a different email address (data is stored in memory)

### Issue: "Password must be at least 8 characters"
**Solution:** Use a password with 8+ characters

### Issue: Backend says "Address already in use"
**Solution:** 
```bash
lsof -ti:5000 | xargs kill -9
```

### Issue: Frontend won't start
**Solution:**
```bash
cd /workspaces/Login_React/my-auth-app
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## Checklist

- [ ] Backend terminal is running and shows "🚀 Server running on http://localhost:5000"
- [ ] Frontend terminal is running and shows "Compiled successfully!"
- [ ] Browser is open to `http://localhost:3000`
- [ ] You can see the Login form
- [ ] Backend console shows `[SIGNUP] Attempt from: your@email.com` when you try to signup

If all checkboxes pass, signup should work!

---

## Still Stuck?

Check the browser console (F12) and copy the error message from the Network or Console tab. The error will show you exactly what went wrong.
