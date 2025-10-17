import { useState, useEffect } from 'react'
import FormSection from './FormSection'

function PRDForm() {
  const [prdData, setPrdData] = useState({
    projectName: '',
    vision: '',
    problemGoal: '',
    targetUser: '',
    valueProposition: '',
    mustHaveFeatures: '',
    outOfScope: '',
    keyAssumptions: '',
    userStories: '',
    successMetrics: '',
    openQuestions: '',
    nextSteps: ''
  })
  const [currentPrdId, setCurrentPrdId] = useState(null)
  const [savedPrds, setSavedPrds] = useState([])
  const [saveStatus, setSaveStatus] = useState('saved') // 'saved', 'saving', 'unsaved'
  const [apiKey, setApiKey] = useState('')
  const [analysis, setAnalysis] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showApiKeyInput, setShowApiKeyInput] = useState(false)

  // Load saved PRDs list and API key on mount
  useEffect(() => {
    const loadPrds = () => {
      const prdsJson = localStorage.getItem('prd-tool-prds')
      if (prdsJson) {
        const prds = JSON.parse(prdsJson)
        setSavedPrds(prds)

        // Load the most recent PRD if exists
        if (prds.length > 0) {
          const mostRecent = prds[0]
          setCurrentPrdId(mostRecent.id)
          setPrdData(mostRecent.data)
        }
      }
    }

    const loadApiKey = () => {
      const savedKey = localStorage.getItem('prd-tool-api-key')
      if (savedKey) {
        setApiKey(savedKey)
      }
    }

    loadPrds()
    loadApiKey()
  }, [])

  // Auto-save effect
  useEffect(() => {
    if (!currentPrdId) return

    setSaveStatus('saving')
    const timeoutId = setTimeout(() => {
      savePrd()
      setSaveStatus('saved')
    }, 1000) // Save 1 second after last change

    return () => clearTimeout(timeoutId)
  }, [prdData, currentPrdId])

  const savePrd = () => {
    if (!prdData.projectName.trim()) {
      // Don't save if no project name
      return
    }

    const prdsJson = localStorage.getItem('prd-tool-prds')
    const prds = prdsJson ? JSON.parse(prdsJson) : []

    const timestamp = new Date().toISOString()
    const prdId = currentPrdId || `prd-${Date.now()}`

    // Find existing PRD or create new entry
    const existingIndex = prds.findIndex(p => p.id === prdId)
    const prdEntry = {
      id: prdId,
      data: prdData,
      lastModified: timestamp,
      created: existingIndex >= 0 ? prds[existingIndex].created : timestamp
    }

    if (existingIndex >= 0) {
      prds[existingIndex] = prdEntry
    } else {
      prds.unshift(prdEntry)
    }

    localStorage.setItem('prd-tool-prds', JSON.stringify(prds))
    setSavedPrds(prds)
    setCurrentPrdId(prdId)
  }

  const handleChange = (field, value) => {
    setSaveStatus('unsaved')
    setPrdData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const loadPrd = (prdId) => {
    const prdsJson = localStorage.getItem('prd-tool-prds')
    if (prdsJson) {
      const prds = JSON.parse(prdsJson)
      const prd = prds.find(p => p.id === prdId)
      if (prd) {
        setPrdData(prd.data)
        setCurrentPrdId(prd.id)
        setSaveStatus('saved')
      }
    }
  }

  const createNewPrd = () => {
    setPrdData({
      projectName: '',
      vision: '',
      problemGoal: '',
      targetUser: '',
      valueProposition: '',
      mustHaveFeatures: '',
      outOfScope: '',
      keyAssumptions: '',
      userStories: '',
      successMetrics: '',
      openQuestions: '',
      nextSteps: ''
    })
    setCurrentPrdId(null)
    setSaveStatus('unsaved')
  }

  const handleSaveClick = () => {
    savePrd()
    setSaveStatus('saved')
  }

  const saveApiKey = (key) => {
    setApiKey(key)
    localStorage.setItem('prd-tool-api-key', key)
  }

  const analyzeAssumptions = async () => {
    if (!apiKey) {
      setShowApiKeyInput(true)
      return
    }

    setIsAnalyzing(true)
    setAnalysis('')

    try {
      // Build the PRD text for analysis
      const prdText = `
Project Name: ${prdData.projectName}

Vision: ${prdData.vision}

Problem & Goal: ${prdData.problemGoal}

Target User: ${prdData.targetUser}

Core Value Proposition: ${prdData.valueProposition}

Must-Have Features: ${prdData.mustHaveFeatures}

Out of Scope: ${prdData.outOfScope}

Key Assumptions: ${prdData.keyAssumptions}

User Stories: ${prdData.userStories}

Success Metrics: ${prdData.successMetrics}

Open Questions: ${prdData.openQuestions}

Next Steps: ${prdData.nextSteps}
      `.trim()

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
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || 'API request failed')
      }

      const data = await response.json()
      const analysisText = data.content[0].text
      setAnalysis(analysisText)
    } catch (error) {
      setAnalysis(`Error analyzing assumptions: ${error.message}`)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const exportToMarkdown = () => {
    // Build the markdown document
    let markdown = `# ${prdData.projectName || 'Product Requirements Document'}\n\n`
    markdown += `*Last updated: ${new Date().toLocaleDateString()}*\n\n`
    markdown += `---\n\n`

    // Add each section
    if (prdData.vision) {
      markdown += `## Vision / Customer Testimonial\n\n${prdData.vision}\n\n`
    }

    if (prdData.problemGoal) {
      markdown += `## Problem & Goal\n\n${prdData.problemGoal}\n\n`
    }

    if (prdData.targetUser) {
      markdown += `## Target User\n\n${prdData.targetUser}\n\n`
    }

    if (prdData.valueProposition) {
      markdown += `## Core Value Proposition\n\n${prdData.valueProposition}\n\n`
    }

    if (prdData.mustHaveFeatures) {
      markdown += `## Must-Have Features (V1)\n\n${prdData.mustHaveFeatures}\n\n`
    }

    if (prdData.outOfScope) {
      markdown += `## Out of Scope (V1)\n\n${prdData.outOfScope}\n\n`
    }

    if (prdData.keyAssumptions) {
      markdown += `## Key Assumptions\n\n${prdData.keyAssumptions}\n\n`
    }

    if (prdData.userStories) {
      markdown += `## User Stories\n\n${prdData.userStories}\n\n`
    }

    if (prdData.successMetrics) {
      markdown += `## Success Metrics\n\n${prdData.successMetrics}\n\n`
    }

    if (prdData.openQuestions) {
      markdown += `## Open Questions\n\n${prdData.openQuestions}\n\n`
    }

    if (prdData.nextSteps) {
      markdown += `## Next Steps\n\n${prdData.nextSteps}\n\n`
    }

    // Add AI analysis if available
    if (analysis) {
      markdown += `---\n\n## AI Assumption Analysis\n\n${analysis}\n\n`
    }

    // Create a downloadable file
    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${prdData.projectName || 'PRD'}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* PRD Selector */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg shadow-md p-6 border border-indigo-200">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Current PRD
            </label>
            <select
              value={currentPrdId || ''}
              onChange={(e) => e.target.value && loadPrd(e.target.value)}
              className="w-full px-4 py-2 border border-indigo-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white"
            >
              <option value="">New PRD (unsaved)</option>
              {savedPrds.map(prd => (
                <option key={prd.id} value={prd.id}>
                  {prd.data.projectName || 'Untitled PRD'} - {new Date(prd.lastModified).toLocaleDateString()}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={createNewPrd}
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          >
            + New PRD
          </button>
        </div>
      </div>

      {/* API Key Configuration */}
      {(showApiKeyInput || !apiKey) && (
        <div className="bg-amber-50 rounded-lg shadow-md p-6 border border-amber-200">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Configure Claude API Key</h3>
          <p className="text-sm text-slate-700 mb-4">
            Enter your Anthropic API key to enable AI-powered assumption analysis.
          </p>
          <div className="flex gap-2">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-..."
              className="flex-1 px-4 py-2 border border-amber-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
            />
            <button
              onClick={() => {
                saveApiKey(apiKey)
                setShowApiKeyInput(false)
              }}
              className="px-6 py-2 bg-amber-600 text-white font-semibold rounded-lg shadow-md hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
            >
              Save Key
            </button>
          </div>
        </div>
      )}

      {/* Show API Key Status when configured */}
      {apiKey && !showApiKeyInput && (
        <div className="bg-green-50 rounded-lg shadow-sm p-4 border border-green-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-800 font-medium">API Key Configured</span>
          </div>
          <button
            onClick={() => setShowApiKeyInput(true)}
            className="text-sm text-green-700 hover:text-green-900 font-medium underline"
          >
            Update Key
          </button>
        </div>
      )}

      {/* Project Name - Special section */}
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-500">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Project Name
        </label>
        <input
          type="text"
          value={prdData.projectName}
          onChange={(e) => handleChange('projectName', e.target.value)}
          placeholder="Enter your project name..."
          className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
        />
      </div>

      {/* Vision Section */}
      <FormSection
        title="Vision / Customer Testimonial"
        description="Paint a picture of the future state - make it aspirational and fun!"
        color="purple"
        value={prdData.vision}
        onChange={(value) => handleChange('vision', value)}
        placeholder="Six months from now, what does success look like? Write this as a customer testimonial..."
      />

      {/* Problem & Goal */}
      <FormSection
        title="Problem & Goal"
        description="What problem are you solving and what's the goal?"
        color="rose"
        value={prdData.problemGoal}
        onChange={(value) => handleChange('problemGoal', value)}
        placeholder="Describe the problem you're addressing and the goal of this project..."
      />

      {/* Target User */}
      <FormSection
        title="Target User"
        description="Who is this for?"
        color="amber"
        value={prdData.targetUser}
        onChange={(value) => handleChange('targetUser', value)}
        placeholder="Describe your primary user, their context, and needs..."
      />

      {/* Core Value Proposition */}
      <FormSection
        title="Core Value Proposition"
        description="What value are you providing?"
        color="emerald"
        value={prdData.valueProposition}
        onChange={(value) => handleChange('valueProposition', value)}
        placeholder="Instead of [current state], we provide [new value]..."
      />

      {/* Must-Have Features */}
      <FormSection
        title="Must-Have Features (V1)"
        description="What features are essential for V1?"
        color="blue"
        value={prdData.mustHaveFeatures}
        onChange={(value) => handleChange('mustHaveFeatures', value)}
        placeholder="List the core features that must be included in V1..."
      />

      {/* Out of Scope */}
      <FormSection
        title="Out of Scope (V1)"
        description="What are you explicitly NOT building in V1?"
        color="slate"
        value={prdData.outOfScope}
        onChange={(value) => handleChange('outOfScope', value)}
        placeholder="List features and functionality to defer to V2 or later..."
      />

      {/* Key Assumptions */}
      <FormSection
        title="Key Assumptions"
        description="What are you assuming to be true?"
        color="orange"
        value={prdData.keyAssumptions}
        onChange={(value) => handleChange('keyAssumptions', value)}
        placeholder="List your key assumptions and how you might validate them..."
      />

      {/* User Stories */}
      <FormSection
        title="User Stories"
        description="How will users interact with this?"
        color="cyan"
        value={prdData.userStories}
        onChange={(value) => handleChange('userStories', value)}
        placeholder="Describe specific user scenarios and workflows..."
      />

      {/* Success Metrics */}
      <FormSection
        title="Success Metrics"
        description="How will you measure success?"
        color="green"
        value={prdData.successMetrics}
        onChange={(value) => handleChange('successMetrics', value)}
        placeholder="Define what success looks like and how you'll measure it..."
      />

      {/* Open Questions */}
      <FormSection
        title="Open Questions"
        description="What do you still need to figure out?"
        color="pink"
        value={prdData.openQuestions}
        onChange={(value) => handleChange('openQuestions', value)}
        placeholder="List questions that need answers or decisions..."
      />

      {/* Next Steps */}
      <FormSection
        title="Next Steps"
        description="What are the immediate next actions?"
        color="indigo"
        value={prdData.nextSteps}
        onChange={(value) => handleChange('nextSteps', value)}
        placeholder="Outline the phased approach and next steps..."
      />

      {/* AI Analysis Section */}
      {analysis && (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg shadow-lg p-8 border-2 border-purple-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold text-purple-900">AI Assumption Analysis</h3>
            <button
              onClick={() => setAnalysis('')}
              className="text-slate-500 hover:text-slate-700 text-sm font-semibold"
            >
              Clear
            </button>
          </div>
          <div className="prose prose-slate max-w-none">
            <div className="whitespace-pre-wrap text-slate-800 leading-relaxed">
              {analysis}
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons - Sticky Footer */}
      <div className="sticky bottom-0 bg-white/95 backdrop-blur-sm border-t border-slate-200 -mx-4 px-4 py-6 mt-8">
        <div className="flex flex-col items-center gap-4">
          {/* Auto-save status indicator */}
          <div className="flex items-center gap-2 text-sm">
            {saveStatus === 'saved' && (
              <>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-green-700">All changes saved</span>
              </>
            )}
            {saveStatus === 'saving' && (
              <>
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                <span className="text-amber-700">Saving...</span>
              </>
            )}
            {saveStatus === 'unsaved' && (
              <>
                <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                <span className="text-slate-600">Unsaved changes</span>
              </>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={handleSaveClick}
              className="px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg shadow-lg hover:bg-indigo-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all transform hover:scale-105"
            >
              Save PRD
            </button>
            <button
              onClick={analyzeAssumptions}
              disabled={isAnalyzing}
              className="px-8 py-4 bg-purple-600 text-white text-lg font-semibold rounded-lg shadow-lg hover:bg-purple-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-purple-300 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Assumptions'}
            </button>
            <button
              onClick={exportToMarkdown}
              className="px-8 py-4 bg-slate-700 text-white text-lg font-semibold rounded-lg shadow-lg hover:bg-slate-800 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-slate-400 transition-all transform hover:scale-105"
            >
              Export to Markdown
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PRDForm
