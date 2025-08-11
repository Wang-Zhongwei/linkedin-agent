# 🚀 Quick Start Guide

## 1. Setup (5 minutes)

```bash
# Run automated setup
./scripts/setup.sh

# Configure API keys
cp .env.example .env
# Edit .env with your OpenAI/Anthropic API keys
```

## 2. Start Backend (2 minutes)

```bash
# Option A: Full Docker setup (recommended)
make dev

# Option B: Local development
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

✅ Backend running at: http://localhost:8000
✅ API docs at: http://localhost:8000/docs

## 3. Install Chrome Extension (1 minute)

1. Open Chrome: `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the `extension/` folder

✅ Extension installed and ready!

## 4. Test Everything (2 minutes)

### Test Backend:

```bash
curl http://localhost:8000/health
# Should return: {"status": "healthy"}
```

### Test Extension:

1. Go to any LinkedIn profile
2. Look for "Add to AI Manager" button
3. Click extension icon in toolbar

### Test Dashboard:

```bash
# Start dashboard
cd dashboard
npm start
```

Visit: http://localhost:3000

## 🎯 VS Code Users

```bash
# Open the project
code .
```

Here's the working `.vscode/launch.json` configuration - customize as needed:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Python: Uvicorn Server",
      "type": "debugpy",
      "request": "launch",
      "module": "uvicorn",
      "console": "integratedTerminal",
      "cwd": "${workspaceFolder}/backend",
      "env": {
        "PYTHONPATH": "${workspaceFolder}/backend"
      },
      "args": ["main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"],
      "justMyCode": false
    },
    {
      "name": "React Dashboard",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/dashboard/node_modules/.bin/react-scripts",
      "args": ["start"],
      "cwd": "${workspaceFolder}/dashboard",
      "console": "integratedTerminal",
      "env": {
        "BROWSER": "none"
      }
    },
    {
      "name": "Debug Chrome Extension",
      "type": "chrome",
      "request": "launch",
      "url": "https://linkedin.com",
      "webRoot": "${workspaceFolder}/extension",
      "userDataDir": "${workspaceFolder}/.vscode/chrome-debug-profile",
      "runtimeArgs": [
        "--load-extension=${workspaceFolder}/extension",
        "--disable-blink-features=AutomationControlled"
      ]
    }
  ],
  "compounds": [
    {
      "name": "Launch Full Stack",
      "configurations": [
        "Python: Uvicorn Server",
        "React Dashboard",
        "Debug Chrome Extension"
      ],
      "stopAll": true
    }
  ]
}
```

Press `F5` or use Run & Debug view (`Ctrl+Shift+D`) to start debugging.

## 🆘 Need Help?

- **Backend issues**: Check `make logs`
- **Extension issues**: Check Chrome DevTools Console
- **Port conflicts**: `lsof -i :8000` and `kill -9 <PID>`

## 📋 Useful Commands

```bash
make dev     # Start everything
make stop    # Stop everything
make logs    # View logs
make clean   # Reset everything
```

That's it! You're ready to build the LinkedIn AI agent! 🎉
