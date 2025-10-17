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

## License

MIT
