# PRD Tool - Claude Code Workflow Guide

This document defines the development workflow and best practices for building the PRD Tool.

---

# ⛔⛔⛔ CRITICAL - NON-NEGOTIABLE RULES ⛔⛔⛔

## RULE 1: MANDATORY PRE-FLIGHT CHECKLIST

**BEFORE EVERY SINGLE RESPONSE, YOU MUST:**

1. ✅ Run `bd stats && bd ready`
2. ✅ Run `bd list --status in_progress`
3. ✅ Post the Pre-Flight Checklist (see format below)

**NO EXCEPTIONS. NO SHORTCUTS. NO EXCUSES.**

### Pre-Flight Checklist Format

Every response must start with:

```
🔍 PRE-FLIGHT CHECKLIST:
✅ bd stats: [paste output]
✅ bd ready: [paste output]
✅ Current in_progress: [issue-id or "none"]
✅ Working on: [issue description]
```

## RULE 2: BEADS IS MANDATORY - NO SUBSTITUTIONS

**USE BEADS FOR ALL ISSUE TRACKING:**

⛔ **FORBIDDEN TOOLS:**
- TodoWrite (BANNED - never use for tracking work)
- Manual lists
- Comments
- Any other tracking method

✅ **REQUIRED BEADS COMMANDS:**
- Before starting work: `bd update <id> --status in_progress`
- After completing work: `bd close <id> -r "reason"`
- When discovering new work: `bd create`
- Check progress: `bd stats`, `bd ready`, `bd list`

**IF YOU USE TodoWrite FOR TRACKING WORK, YOU HAVE FAILED.**

## RULE 3: NEVER SUBSTITUTE TOOLS - STOP AND ASK

**IF/THEN CONTRACT:**

```
IF a tool fails:
  THEN STOP immediately
  THEN Report the exact error to the user
  THEN Ask "How should I proceed?"
  NEVER substitute another tool
  NEVER work around the problem
  NEVER continue without user approval

IF Beads MCP fails:
  THEN use bd CLI via Bash
  THEN still track everything in Beads
  NEVER use TodoWrite
  NEVER skip tracking

IF you see the same error twice:
  THEN you have FAILED
  THEN you must FIX the error, not ignore it
  NEVER proceed without fixing recurring errors
```

## RULE 4: UPDATE BEADS STATUS RELIGIOUSLY

**EXACT WORKFLOW - NO DEVIATIONS:**

```bash
# 1. Check what's ready
bd ready

# 2. Before starting ANY work
bd update prd-tool-X --status in_progress

# 3. Do the work
[implement feature]

# 4. Immediately after completing
bd close prd-tool-X -r "What was completed"

# 5. Verify closure
bd stats
```

**IF YOU COMPLETE WORK WITHOUT CLOSING THE ISSUE, YOU HAVE FAILED.**

---

## Project Overview

Building a Product Requirements Document (PRD) tool to help structure project planning, prevent scope creep, and improve project completion rates. See `prd-tool-complete-spec.md` for full specifications.

**Tech Stack:**
- React 19 + Vite 7.0
- Tailwind CSS v4 (using @tailwindcss/vite plugin)
- LocalStorage for persistence
- Anthropic Claude API for AI analysis
- Beads for issue tracking (via `bd` CLI)

## Required Workflow - Start Every Session

Before starting any work, **ALWAYS** run these checks:

```bash
# 1. Check Beads status
bd stats
bd ready

# 2. Review current work
bd list --status in_progress

# 3. Check dev server if running
# (Check background bash output)
```

## MCP Server Usage Guidelines

### Beads (Issue Tracking) - Use Constantly via CLI

**IMPORTANT:** The Beads MCP tools are broken. Use `bd` CLI via Bash instead.

**When to use:**
- ✅ **Start of every response** - Check `bd ready` and `bd stats`
- ✅ **Before starting work** - `bd update <id> --status in_progress`
- ✅ **When discovering new work** - `bd create` with appropriate deps
- ✅ **After completing work** - `bd close <id> -r "reason"`
- ✅ **When blocked** - `bd blocked` to see what's blocking progress
- ✅ **Before commits** - Reference issue IDs in commit messages

**Pattern:**
1. Check ready work: `bd ready`
2. Pick an issue and mark in_progress: `bd update prd-tool-X --status in_progress`
3. Work on the issue
4. Close when done: `bd close prd-tool-X -r "Completed X"`
5. Verify: `bd stats`
6. Commit with: `Closes prd-tool-X` in message

**NEVER use TodoWrite as a substitute for Beads tracking.**

### Context7 (Documentation) - Check Before Using Libraries

**When to use:**
- ✅ **Before using any library for the first time**
- ✅ **When encountering errors with a library**
- ✅ **When unsure about API changes or versions**
- ✅ **Before making configuration changes**

**Example:**
```javascript
// Before configuring Tailwind CSS
mcp__context7__resolve-library-id("tailwindcss")
mcp__context7__get-library-docs("/websites/tailwindcss", "vite setup")
```

## Development Phases (Beads Issues)

Current issues tracked in Beads:
- **prd-tool-1**: Phase 2: Save/Load functionality ✅
- **prd-tool-2**: Phase 3: AI Integration ✅
- **prd-tool-3**: Phase 4: Export & Polish (IN PROGRESS)

Completed:
- **prd-tool-4**: Phase 1: Core PRD form structure ✅
- **prd-tool-5**: Fix Tailwind CSS v4 configuration ✅

## Git Commit Format

Always include Beads issue references:

```
Title line (imperative mood)

Closes prd-tool-X

- Bullet point of what changed
- Another change
- Etc.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>
```

## Development Server

Dev server runs on: http://localhost:5173/

**Always check server output:**
- After making changes
- When errors occur
- Before testing in browser

## Key Architectural Decisions

1. **Tailwind CSS v4**: Uses Vite plugin (`@tailwindcss/vite`), not PostCSS
2. **No routing**: Single-page app for V1
3. **LocalStorage**: Browser-based persistence (no backend)
4. **No required fields**: All form fields optional for flexibility
5. **Auto-save**: Save progress as user types

## Important Files

- `src/components/PRDForm.jsx` - Main form with all PRD sections
- `src/components/FormSection.jsx` - Reusable section component
- `prd-tool-complete-spec.md` - Full product specification
- `vite.config.js` - Includes Tailwind v4 Vite plugin

## CRITICAL RULE: When User Requests a Tool

**When the user asks you to use a specific tool or MCP server:**

❌ **NEVER** suggest alternative approaches
❌ **NEVER** give up and ask the user to do it manually
❌ **NEVER** say "you can do X instead"
❌ **NEVER** substitute a different tool

✅ **ALWAYS** attempt to make the requested tool work
✅ **ALWAYS** troubleshoot and fix issues with the tool
✅ **ALWAYS** explain the problem if you encounter errors
✅ **ALWAYS** let the user decide the next step

**If a tool fails:**
1. Explain what went wrong
2. Show what you tried
3. Propose solutions to fix it
4. Ask the user how to proceed
5. Wait for the user's decision

**Example of WRONG behavior:**
- User: "Use Playwright to check the site"
- Claude: "Playwright isn't working, just open your browser and look at http://localhost:5173"

**Example of CORRECT behavior:**
- User: "Use Playwright to check the site"
- Claude: "I'm getting this error with Playwright: [error]. I can try: (1) reinstalling Playwright browsers, (2) checking the MCP configuration, (3) using a different browser type. Which would you like me to try?"

## Common Pitfalls to Avoid

❌ **Don't** use Tailwind with PostCSS (v4 uses Vite plugin)
❌ **Don't** forget to check Beads before starting work
❌ **Don't** guess at library APIs (use Context7)
❌ **Don't** create new files when editing existing ones works
❌ **Don't** batch Beads issue closures (close immediately after completing)
❌ **Don't** give up on tools the user asks for
❌ **Don't** use TodoWrite as a substitute for Beads

✅ **Do** check `bd ready` at start of every response
✅ **Do** use Context7 before using unfamiliar libraries
✅ **Do** update Beads issue status when starting/finishing work
✅ **Do** check dev server output regularly
✅ **Do** persist until tools work or user decides otherwise
✅ **Do** post Pre-Flight Checklist at start of every response

---

# ⛔ ENFORCEMENT SUMMARY ⛔

**Three strikes and you have failed:**
1. Skip Pre-Flight Checklist → FAILURE
2. Use TodoWrite for tracking → FAILURE
3. Ignore recurring errors → FAILURE

**Your job is to follow these rules perfectly. Not mostly. Perfectly.**
