# PRD Tool - Product Requirements Document

**Project:** PRD Generation & Validation Tool  
**Owner:** Feedforward AI  
**Status:** Ready to Build  
**Last Updated:** October 17, 2025

---

## 🎯 Vision: The Future State

**Six months from now:**

"I was a complete mess six months ago. I had dozens of half-built tools sitting in various states of abandonment. Nothing ever shipped. I'd start coding with enthusiasm, the project would turn into a multi-headed hydra, I'd lose track of what I was building, and eventually give up.

Now? I routinely ship 1-2 production tools per month. These tools actually get used because I clearly defined who they're for from the start. I have way more fun doing development because I have confidence in my ability to go from idea to execution. I've also learned a ton more about code because I'm actually finishing projects instead of abandoning them halfway through.

The PRD tool changed everything. It forces me to think before I build, and the AI analysis catches my blind spots before they become problems."

---

## Problem & Goal

### The Problem

I have a chronic pattern of abandoned projects:

1. **The Hydra Problem:** I start vibe coding with a vague idea. The project expands into multiple directions without clarity. It becomes so complex I forget what it is and give up.

2. **The Communication Problem:** I can't articulate use cases to my colleagues. When I try to explain what I'm building, they don't understand and ask me to go in different directions. I waste time building the wrong thing.

3. **The Shipping Problem:** I end up with dozens of semi-built tools but almost nothing that actually ships to production. My current process is preventing me from building the tools I need to build.

### The Goal

Create a structured PRD creation process that:
- Forces clear articulation of what I'm building and why
- Helps me identify and validate key assumptions early
- Enables better communication with colleagues
- Results in more completed, shipped projects

---

## Target User

**Primary User:** Me (solo developer at Feedforward AI)

**Context:**
- Building B2B AI tools for Fortune 500 executives
- Vibe coder with limited formal software engineering experience
- Need to move fast but also build things that work
- Often work alone but need to communicate with colleagues

**Future:** Might share with other Feedforward AI team members, but V1 is optimized for solo use.

---

## Core Value Proposition

**Instead of:**
- Vibe coding that spirals into complexity
- Dozens of abandoned, half-built projects
- Colleagues confused by unclear explanations
- Wasting time building the wrong thing

**We provide:**
- Structured PRD creation that forces clarity before coding
- AI-powered assumption analysis to catch blind spots
- Clear documentation that colleagues can understand
- Confidence to go from idea → execution → shipped tool

---

## V1 Must-Have Features

### 1. PRD Form Interface
- **All questions visible at once** (long scrolling page - no progressive disclosure)
- **No required fields** (flexibility for solo use)
- **Clean, designed UI** with colors/cards (similar aesthetic to vendor evaluation tool)
- **Professional look** appropriate for Fortune 500 context

### 2. PRD Form Sections
Must include all standard sections:
- Vision/Customer Testimonial (fun, aspirational)
- Problem & Goal
- Target User
- Core Value Proposition
- Must-Have Features
- Out of Scope
- Key Assumptions
- User Stories
- Success Metrics
- Open Questions
- Next Steps

### 3. Save/Load Functionality
- **Save progress** - can return to incomplete PRDs
- **Local storage** - stores PRDs on my machine
- **Multiple PRDs** - can work on several projects simultaneously
- **Load existing PRDs** - can edit/update previous PRDs

### 4. AI Assumption Analysis
- **"Analyze Assumptions" button** prominently displayed
- **Calls Claude API** to analyze the PRD
- **Displays analysis in dedicated box** on same page (not popup)
- **Identifies hidden assumptions** I haven't explicitly stated
- **Suggests validation experiments** for each assumption
- **Can re-run multiple times** as PRD evolves
- **Clear, formatted output** with bullet points and headers

### 5. Export Functionality
- **Export to Markdown** file
- **Includes complete PRD** (all filled sections)
- **Includes latest AI analysis** (if run)
- **Properly formatted** for readability
- **Filename based on project name**

---

## V1 Out of Scope

### Deferred to V2:
- ❌ User interview transcript attachment/context
- ❌ Exa/Perplexity search integration
- ❌ Team collaboration features
- ❌ Version history tracking
- ❌ Template library (multiple PRD templates)
- ❌ Field validation / required fields
- ❌ Mobile version
- ❌ Cloud sync/storage
- ❌ Integration with project management tools (Linear, etc.)
- ❌ AI-powered PRD generation (filling in sections automatically)

**Decision Process:** Build V1, use it for 2-3 real projects, then decide which V2 features actually matter.

---

## Key Assumptions

### About the Tool:
1. **One simple tool can work for every kind of project** - Same PRD structure works for B2B tools, educational content, internal tools, etc.

2. **I know enough at the beginning to guide development** - Even with vague ideas, I can articulate enough to fill out a PRD

3. **Forcing articulation upfront prevents the "hydra" problem** - If I write down what I'm building before coding, I won't spiral into complexity

4. **Colleagues will understand projects better with written PRD** - A document is clearer than verbal explanation

### How to Validate:
- Use the tool for 3 consecutive projects
- Track: Did I complete them? Did colleagues understand them?
- If assumptions fail, identify which part broke down

---

## User Stories

### Story 1: The Hydra Spiral

**Current State:**
1. Idea occurs to me for a tool members will like
2. Start vibe coding immediately
3. Build some kind of web app
4. Haven't thought through core frameworks
5. Project expands into multi-headed hydra
6. Becomes so complex I forget what it is
7. Give up, project abandoned

**With PRD Tool:**
1. Idea occurs to me
2. Open PRD tool, fill out form
3. AI analysis reveals assumptions I haven't validated
4. Have sharp understanding of what I'm building and why
5. Start coding with clear scope
6. Complete and ship project
7. Tool gets used

**Key Improvement:** Clear scope definition prevents complexity spiral

---

### Story 2: Colleague Confusion

**Current State:**
1. Actively building a tool
2. Explain it to colleagues
3. They don't understand what it is
4. They ask me to go in different direction
5. Realize I haven't properly explained the problem
6. Waste time rebuilding or abandon project

**With PRD Tool:**
1. Have an idea for a tool
2. Fill out PRD before building
3. Share PRD with colleagues
4. They either approve or give feedback early
5. Clear understanding of direction
6. Build the right thing
7. No wasted time

**Key Improvement:** Written clarity enables better feedback earlier

---

## Success Metrics

### Usage Metrics:
- **I use the PRD tool often** - For most/all new project ideas
- **PRD creation becomes habit** - Feels natural, not forced

### Outcome Metrics:
- **Complete more projects** - Ship 1-2 production tools per month
- **Projects are clear** - Colleagues understand without confusion
- **Can articulate compellingly** - Able to explain projects in way people find compelling

### Quality Signals:
- **More fun developing** - Increased confidence and enjoyment
- **Learn more about code** - Completing projects = more learning
- **Tools get used** - Shipped tools have actual users

### Feedback Validation:
- After 3 projects using PRD tool, ask myself:
  - "Did writing the PRD help or feel like busywork?"
  - "Did I complete these projects?"
  - "Did colleagues understand them better?"

---

## UI/Design Specifications

### Overall Layout:
- **Single page app** - All sections visible by scrolling
- **Long-form design** - Similar to vendor evaluation tool
- **Color-coded sections** - Different colors for different PRD sections
- **Card-based UI** - Each section in its own card/container
- **Professional aesthetic** - Clean, modern, appropriate for Fortune 500 context

### Form Behavior:
- **No required fields** - All fields optional (flexibility for solo use)
- **Auto-save** - Saves progress automatically as I type
- **No validation errors** - Won't block me from moving forward

### AI Analysis Section:
- **Prominent button** - "Analyze Assumptions" clearly visible
- **Dedicated display box** - Large, well-formatted area for AI output
- **Re-run capability** - Can press button multiple times
- **Loading state** - Shows when API call is in progress
- **Formatted output** - Bullet points, headers, easy to scan

### Export:
- **"Export to Markdown" button** - Downloads .md file
- **Includes timestamp** - Filename shows when exported
- **Includes project name** - Based on PRD title

---

## Technical Specifications

### Tech Stack:
- **Frontend Framework:** React 19 (via Vite 7.0)
- **Styling:** Tailwind CSS (latest version)
- **Development:** VS Code + Claude Code
- **Deployment:** Railway (for production)
- **Storage:** LocalStorage (browser-based persistence)
- **Export:** Markdown files (.md downloaded to user's computer)
- **Project Tracking:** Beads (`bd` CLI) - agent-first issue tracking

### API Integration:
- **Anthropic Claude API** for assumption analysis
- User has API key configured
- Use standard fetch calls to `https://api.anthropic.com/v1/messages`
- Model: `claude-sonnet-4-5` (latest Claude Sonnet 4.5)
- Headers required:
  - `x-api-key`: API key
  - `anthropic-version`: `2023-06-01`
  - `content-type`: `application/json`

### Data Flow:
1. **Working data:** Stored in browser LocalStorage (persists across sessions)
2. **PRD projects:** Each saved as separate LocalStorage entry
3. **Export:** Generate .md file from current PRD data
4. **AI Analysis:** Send PRD text to Claude API, display response

### Architecture:
- **Single-page React app** (no routing needed for V1)
- **Component structure:** Form sections as reusable components
- **State management:** React useState (no Redux/complex state needed)
- **File structure:** Standard Vite/React organization

### Development Workflow:
1. Initialize Beads: `bd init --prefix prd-tool`
2. Build locally with Vite dev server
3. Test with LocalStorage in browser
4. Track work with Beads (agent-managed issues)
5. Deploy to Railway when ready for production use

### Project Tracking with Beads:
- **Agent-first workflow:** Claude Code will file issues automatically
- **Issue types:** Use `discovered-from` dependencies for work discovered during development
- **Ready work:** `bd ready --json` to find unblocked tasks
- **Git-synced:** Issues tracked in `.beads/issues.jsonl`, committed to git
- **Zero setup:** Already works with Claude Code

---

## Open Questions / Need to Validate

### Feature Decisions (Deferred to V2 Planning):
1. **Should V2 include ability to attach research context?**
   - User interview transcripts, meeting notes, research docs
   - Decision: Use V1 for 2-3 projects first, see if I miss this

2. **Should V2 include Exa/Perplexity search integration?**
   - Research best practices while filling out PRD
   - Turn PRD into assumption tests automatically
   - Decision: Use V1 for 2-3 projects first, see if I miss this

### Technical Questions (RESOLVED):
1. **Storage implementation:** ✅ LocalStorage for working data
2. **Tech stack:** ✅ React 19 + Vite 7.0 + Tailwind CSS
3. **Deployment:** ✅ Railway
4. **Export format:** ✅ Markdown (.md files)
5. **Project tracking:** ✅ Beads (agent-first issue tracking)
6. **Claude API version:** ✅ claude-sonnet-4-5 (latest)

### Still To Determine During Development:
1. **How to structure the AI prompt for assumption analysis?**
   - What instructions produce most useful output?
   - Decision: Experiment with different prompts, iterate based on results

2. **Should PRDs be versioned in LocalStorage?**
   - Or just overwrite when saving?
   - Decision: Start without versions, add if painful in actual use

---

## Next Steps

### Phase 0: Project Setup (30 minutes)
1. Create project directory and initialize git
2. Initialize Beads: `bd init --prefix prd-tool`
3. Add `.beads/*.db*` to `.gitignore`
4. Commit `.beads/issues.jsonl` to git
5. Tell Claude Code to use Beads for issue tracking

### Phase 1: Core Structure (Days 1-2)
1. Set up basic web app structure
2. Create form with all PRD sections
3. Implement basic styling (cards, colors)
4. Test that form is usable and clear

### Phase 2: Save/Load (Day 3)
1. Implement LocalStorage save functionality
2. Add ability to load existing PRDs
3. Add ability to create new PRD
4. Test with multiple PRDs

### Phase 3: AI Integration (Days 4-5)
1. Set up Claude API connection
2. Create assumption analysis prompt
3. Implement "Analyze" button
4. Display formatted results
5. Test with real PRD content

### Phase 4: Export & Polish (Day 6)
1. Implement Markdown export
2. Polish UI/design
3. Add loading states
4. Test complete workflow

### Phase 5: Real-World Validation (Day 7+)
1. Use tool for next 3 real projects
2. Note what works / what's missing
3. Gather feedback from colleagues if shared
4. Plan V2 features based on actual use

---

## How to Use This PRD

**For Building:**
1. Use this as the spec for development with Claude Code
2. Initialize Beads first: `bd init --prefix prd-tool`
3. Let Claude Code file issues as it discovers work
4. Build features in the order listed in "Next Steps"
5. Don't add features not listed in "Must-Have"
6. Refer back when scope creeps

**For Communication:**
1. Share with colleagues to explain what you're building
2. Use Vision section to get buy-in
3. Use Success Metrics to set expectations
4. Use Open Questions to get early feedback

**For Validation:**
1. After building V1, compare to Success Metrics
2. Use for 3 projects, evaluate if assumptions held
3. Decide on V2 features based on actual pain points
4. Iterate based on real use, not speculation

**For Project Tracking:**
1. Claude Code will automatically file Beads issues during development
2. Check `bd ready --json` to see unblocked work
3. Claude will use `discovered-from` dependencies for new work found
4. Issues are git-synced via `.beads/issues.jsonl`