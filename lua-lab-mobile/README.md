# Lua Lab Mobile v0.3

Mobile-first web app/PWA and Android (Capacitor) project. The user's original logo is included as `frontend/src/assets/lua-lab-logo.png`.

## Open and run from Android
The source can be edited on Android with a code editor such as Acode or another editor that supports project folders. To run the web app, use a Node-capable Android environment (for example Termux) or deploy the frontend to a static hosting provider. A browser can then install the PWA from its menu.

## Build Android APK
Capacitor Android builds require Android SDK/Gradle tooling. This can be done in a cloud build service or Android Studio; the Android project is generated with:
```bash
cd frontend
npm install
npm run build
npx cap add android
npx cap sync android
```

## Connect the AI
The mobile app's Settings button accepts the public HTTPS URL of your Lua Lab backend. The backend uses a locally hosted Ollama model, default `qwen2.5-coder:3b`:
```bash
ollama pull qwen2.5-coder:3b
ollama serve
cd backend
pip install -r requirements.txt
OLLAMA_HOST=http://127.0.0.1:11434 uvicorn main:app --host 0.0.0.0 --port 8000
```
Host this backend on a server you control and configure its HTTPS URL in the app. Do not expose an unauthenticated code execution service publicly. The Luau runner is optional and should only be enabled behind authentication and a hardened isolated container.

## Roblox Studio
The Studio workflow is copy/export: copy Luau from the editor and paste into a Script, LocalScript, or ModuleScript in your own Roblox Studio experience. This app does not inject into Roblox clients or execute code in other people's games.
