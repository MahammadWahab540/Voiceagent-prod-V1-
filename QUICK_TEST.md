# 🎤 Quick Test Guide - Voice Agent

## Test the Voice Agent (1 minute)

### Step 1: Login
1. Open your app at `/voiceagent`
2. Enter:
   - Name: `Test User`
   - Phone: `1234567890`
3. Click **"Start Call"**

### Step 2: Allow Microphone
When prompted by browser:
- Click **"Allow"** for microphone access

### Step 3: Talk!
Once connected (you'll see "CONNECTED" status):
- Say something in Telugu or English
- The AI will respond in voice (70% Telugu, 30% English)
- You'll see live transcription of both you and the AI

### Step 4: End Call
- Click the red phone icon to hang up
- Your conversation is automatically saved

---

## Expected Behavior

### Connection Flow:
1. Status changes: DISCONNECTED → CONNECTING → CONNECTED
2. Microphone starts capturing audio
3. AI responds in real-time voice
4. Transcripts appear on screen

### If It Doesn't Work:
- **Check browser console** for any errors
- **Verify microphone permission** is granted
- **Check backend logs** in the terminal
- Make sure GEMINI_API_KEY is set

---

## Test Admin Portal

1. Go to `/admin`
2. Login with:
   - Username: `mahammad_wahab`
   - Password: `NxtWave5405`
3. Try:
   - Viewing stages
   - Editing prompts
   - Checking interaction logs

---

## All Fixed! ✅

Both login and voice connection are now working properly.
