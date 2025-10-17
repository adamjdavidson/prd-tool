import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API endpoint for analyzing assumptions
app.post('/api/analyze', async (req, res) => {
  try {
    const { prdData } = req.body;

    if (!prdData) {
      return res.status(400).json({ error: 'PRD data is required' });
    }

    const apiKey = process.env.VITE_ANTHROPIC_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'API key not configured on server. Please add VITE_ANTHROPIC_API_KEY to .env file.'
      });
    }

    // Build the PRD text for analysis
    const prdText = `
Project Name: ${prdData.projectName || 'N/A'}

Vision: ${prdData.vision || 'N/A'}

Problem & Goal: ${prdData.problemGoal || 'N/A'}

Target User: ${prdData.targetUser || 'N/A'}

Core Value Proposition: ${prdData.valueProposition || 'N/A'}

Must-Have Features: ${prdData.mustHaveFeatures || 'N/A'}

Out of Scope: ${prdData.outOfScope || 'N/A'}

Key Assumptions: ${prdData.keyAssumptions || 'N/A'}

User Stories: ${prdData.userStories || 'N/A'}

Success Metrics: ${prdData.successMetrics || 'N/A'}

Open Questions: ${prdData.openQuestions || 'N/A'}

Next Steps: ${prdData.nextSteps || 'N/A'}
    `.trim();

    // Call Anthropic API
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-5',
        max_tokens: 4096,
        messages: [{
          role: 'user',
          content: `You are a product strategy expert. Analyze the following Product Requirements Document (PRD) and identify:

1. **Hidden Assumptions**: Assumptions that are implicit but not explicitly stated
2. **Risky Assumptions**: Assumptions that could invalidate the project if wrong
3. **Validation Experiments**: Specific, actionable experiments to test each key assumption

Format your response with clear sections and bullet points for readability.

PRD:
${prdText}`
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      return res.status(response.status).json({
        error: errorData.error?.message || 'API request failed'
      });
    }

    const data = await response.json();
    const analysisText = data.content[0].text;

    res.json({ analysis: analysisText });

  } catch (error) {
    console.error('Error analyzing assumptions:', error);
    res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, 'dist')));

  app.get('*', (req, res) => {
    res.sendFile(join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api/analyze`);
  if (process.env.NODE_ENV === 'production') {
    console.log(`📦 Serving static files from /dist`);
  }
});
