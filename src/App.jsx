import { useState } from 'react'
import PRDForm from './components/PRDForm'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">PRD Tool</h1>
          <p className="text-slate-600">Product Requirements Document Generator</p>
        </header>
        <PRDForm />
      </div>
    </div>
  )
}

export default App
