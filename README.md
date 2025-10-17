# PRD Tool

A Product Requirements Document (PRD) generator with AI-powered assumption analysis.

## Features

- 📝 Structured PRD form with 11 sections
- 💾 Auto-save to browser localStorage
- 📚 Manage multiple PRDs
- 🤖 AI-powered assumption analysis (Claude API)
- 📄 Export to Markdown
- 🎨 Clean, responsive UI with Tailwind CSS v4

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Key

Copy the example environment file and add your Anthropic API key:

```bash
cp .env.example .env
```

Edit `.env` and replace `your-api-key-here` with your actual Anthropic API key:

```
VITE_ANTHROPIC_API_KEY=sk-ant-api03-...
```

Get your API key from: https://console.anthropic.com/

### 3. Run Development Server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Usage

1. **Create a PRD**: Click "+ New PRD" to start a new document
2. **Fill in sections**: Add information to any of the 11 PRD sections
3. **Auto-save**: Changes are automatically saved to localStorage
4. **Analyze**: Click "Analyze Assumptions" to get AI insights
5. **Export**: Click "Export to Markdown" to download a .md file

## Project Structure

- `src/components/PRDForm.jsx` - Main form component
- `src/components/FormSection.jsx` - Reusable section component
- `src/App.jsx` - App wrapper
- `src/main.jsx` - Entry point

## Tech Stack

- **React 19** - UI framework
- **Vite 7** - Build tool
- **Tailwind CSS v4** - Styling (via @tailwindcss/vite plugin)
- **Anthropic Claude API** - AI analysis

## Development

This project uses:
- **Beads** (`bd`) for issue tracking (see `.beads/`)
- **Tailwind CSS v4** with Vite plugin (no PostCSS needed)
- **LocalStorage** for client-side persistence

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Deployment

### Deploy to Railway

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template)

**Steps:**

1. **Push to GitHub** (if not already done):
   ```bash
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Create a new Railway project:**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Add environment variable:**
   - In Railway dashboard, go to your service
   - Click "Variables" tab
   - Add: `VITE_ANTHROPIC_API_KEY` = `your-api-key-here`

4. **Deploy:**
   - Railway will automatically build and deploy
   - Your app will be live at `https://your-app.up.railway.app`

**Railway will automatically:**
- Run `npm install`
- Run `npm run build` to build the frontend
- Run `npm start` to start the production server
- Serve both frontend and backend on the same domain

### Other Deployment Options

- **Vercel**: Not recommended (backend needs Node.js server)
- **Render**: Similar to Railway, use "Build Command: `npm run build`" and "Start Command: `npm start`"
- **Fly.io**: Requires Dockerfile
- **Heroku**: Use Procfile: `web: npm start`

## License

MIT
