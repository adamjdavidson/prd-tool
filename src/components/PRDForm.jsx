import { useState } from 'react'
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

  const handleChange = (field, value) => {
    setPrdData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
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
          className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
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

      {/* Action Buttons */}
      <div className="flex gap-4 pt-6">
        <button className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
          Save PRD
        </button>
        <button className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition-colors">
          Analyze Assumptions
        </button>
        <button className="px-6 py-3 bg-slate-600 text-white font-semibold rounded-lg shadow-md hover:bg-slate-700 transition-colors">
          Export to Markdown
        </button>
      </div>
    </div>
  )
}

export default PRDForm
