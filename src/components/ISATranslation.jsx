import React, { useState } from 'react'
import { 
  Code2, 
  ArrowRight, 
  Upload, 
  Download, 
  Zap, 
  Clock, 
  FileCode,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'

const ISATranslation = () => {
  const [sourceISA, setSourceISA] = useState('EVM')
  const [targetISA, setTargetISA] = useState('SVM')
  const [optimizationLevel, setOptimizationLevel] = useState('VERIFICATION')
  const [bytecode, setBytecode] = useState('')
  const [isTranslating, setIsTranslating] = useState(false)
  const [translationResult, setTranslationResult] = useState(null)

  const isaOptions = [
    { id: 'EVM', name: 'EVM (Ethereum)', description: 'Ethereum Virtual Machine bytecode' },
    { id: 'SVM', name: 'SVM (Solana)', description: 'Solana Virtual Machine instructions' },
    { id: 'WASM', name: 'WebAssembly', description: 'WebAssembly binary format' }
  ]

  const optimizationOptions = [
    { 
      id: 'SIZE', 
      name: 'Size Optimized', 
      description: 'Minimize instruction count and binary size'
    },
    { 
      id: 'SPEED', 
      name: 'Speed Optimized', 
      description: 'Maximize execution performance'
    },
    { 
      id: 'VERIFICATION', 
      name: 'Verification Optimized', 
      description: 'Optimize for onchain dispute resolution'
    }
  ]

  const exampleBytecode = {
    EVM: '0x6080604052348015600f57600080fd5b506004361060285760003560e01c8063c298557814602d575b600080fd5b60336047565b604051603e9190605a565b60405180910390f35b60006001905090565b6054816073565b82525050565b6000602082019050606d6000830184604d565b92915050565b600081905091905056',
    SVM: 'B7000000000000000400000001000000020000000300000004000000050000000600000007000000',
    WASM: '0061736d0100000001070160027f7f017f030201000707010373756d00000a09010700200020016a0b'
  }

  const recentTranslations = [
    {
      id: '1',
      source: 'EVM',
      target: 'SVM',
      optimization: 'VERIFICATION',
      instructionCount: 1247,
      estimatedProofSize: 4096,
      cost: 0.012,
      timestamp: '2024-01-15T10:30:00Z',
      status: 'completed'
    },
    {
      id: '2',
      source: 'SVM',
      target: 'EVM',
      optimization: 'SIZE',
      instructionCount: 892,
      estimatedProofSize: 3204,
      cost: 0.008,
      timestamp: '2024-01-15T09:15:00Z',
      status: 'completed'
    },
    {
      id: '3',
      source: 'EVM',
      target: 'WASM',
      optimization: 'SPEED',
      instructionCount: 2156,
      estimatedProofSize: 6812,
      cost: 0.021,
      timestamp: '2024-01-15T08:45:00Z',
      status: 'completed'
    }
  ]

  const handleTranslate = async () => {
    if (!bytecode.trim()) return

    setIsTranslating(true)
    setTranslationResult(null)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000))

    const mockResult = {
      translatedInstructions: '0x' + Array(128).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
      instructionCount: Math.floor(Math.random() * 2000) + 500,
      estimatedProofSize: Math.floor(Math.random() * 5000) + 2000,
      optimizationMetrics: {
        sizeReduction: Math.floor(Math.random() * 40) + 20,
        gasEfficiency: Math.floor(Math.random() * 30) + 15,
        verificationTime: Math.floor(Math.random() * 50) + 10
      },
      cost: Number((Math.random() * 0.05 + 0.005).toFixed(3))
    }

    setTranslationResult(mockResult)
    setIsTranslating(false)
  }

  const loadExample = () => {
    setBytecode(exampleBytecode[sourceISA] || '')
  }

  const formatTimeAgo = (dateStr) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now - date
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    return `${diffHours}h ago`
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-text mb-2">ISA Translation</h1>
        <p className="text-text-muted leading-7">Convert execution runtimes between EVM, SVM, and WASM instruction sets for cross-chain dispute resolution.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Translation Interface */}
        <div className="lg:col-span-2 space-y-6">
          {/* ISA Selection */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-medium text-text mb-4">Instruction Set Translation</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Source ISA */}
              <div>
                <label className="block text-sm font-medium text-text-muted mb-2">Source ISA</label>
                <select
                  value={sourceISA}
                  onChange={(e) => setSourceISA(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-elevated border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  {isaOptions.map(option => (
                    <option key={option.id} value={option.id} className="bg-surface-elevated">
                      {option.name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-text-muted mt-1">
                  {isaOptions.find(opt => opt.id === sourceISA)?.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-text-muted mt-6" />
              </div>

              {/* Target ISA */}
              <div>
                <label className="block text-sm font-medium text-text-muted mb-2">Target ISA</label>
                <select
                  value={targetISA}
                  onChange={(e) => setTargetISA(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-elevated border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  {isaOptions.filter(opt => opt.id !== sourceISA).map(option => (
                    <option key={option.id} value={option.id} className="bg-surface-elevated">
                      {option.name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-text-muted mt-1">
                  {isaOptions.find(opt => opt.id === targetISA)?.description}
                </p>
              </div>
            </div>

            {/* Optimization Level */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-text-muted mb-3">Optimization Level</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {optimizationOptions.map(option => (
                  <label key={option.id} className="relative">
                    <input
                      type="radio"
                      value={option.id}
                      checked={optimizationLevel === option.id}
                      onChange={(e) => setOptimizationLevel(e.target.value)}
                      className="sr-only"
                    />
                    <div className={`p-4 rounded-lg border transition-all cursor-pointer ${
                      optimizationLevel === option.id
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-surface-elevated text-text hover:border-accent hover:bg-accent/5'
                    }`}>
                      <div className="font-medium text-sm mb-1">{option.name}</div>
                      <div className="text-xs opacity-75">{option.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Bytecode Input */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-text-muted">Source Bytecode</label>
                <button
                  onClick={loadExample}
                  className="text-xs text-accent hover:text-accent-muted transition-colors"
                >
                  Load Example
                </button>
              </div>
              <textarea
                value={bytecode}
                onChange={(e) => setBytecode(e.target.value)}
                placeholder={`Enter your ${sourceISA} bytecode here...`}
                className="w-full h-32 px-4 py-3 bg-surface-elevated border border-border rounded-lg text-text placeholder-text-muted font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
              />
            </div>

            {/* Translate Button */}
            <button
              onClick={handleTranslate}
              disabled={!bytecode.trim() || isTranslating}
              className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
            >
              {isTranslating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Translating...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Translate Instructions</span>
                </>
              )}
            </button>
          </div>

          {/* Translation Result */}
          {translationResult && (
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center space-x-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <h3 className="text-xl font-medium text-text">Translation Complete</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-surface-elevated rounded-lg p-4">
                  <p className="text-text-muted text-sm">Instruction Count</p>
                  <p className="text-text text-xl font-semibold">{translationResult.instructionCount.toLocaleString()}</p>
                </div>
                <div className="bg-surface-elevated rounded-lg p-4">
                  <p className="text-text-muted text-sm">Proof Size</p>
                  <p className="text-text text-xl font-semibold">{(translationResult.estimatedProofSize / 1024).toFixed(1)} KB</p>
                </div>
                <div className="bg-surface-elevated rounded-lg p-4">
                  <p className="text-text-muted text-sm">Cost</p>
                  <p className="text-text text-xl font-semibold">${translationResult.cost}</p>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-text-muted mb-2">Translated Instructions</label>
                <div className="relative">
                  <textarea
                    value={translationResult.translatedInstructions}
                    readOnly
                    className="w-full h-24 px-4 py-3 bg-surface-elevated border border-border rounded-lg text-text font-mono text-sm resize-none"
                  />
                  <button className="absolute top-2 right-2 p-2 text-text-muted hover:text-text hover:bg-surface rounded transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-text-muted">Size Reduction</p>
                  <p className="text-success font-medium">-{translationResult.optimizationMetrics.sizeReduction}%</p>
                </div>
                <div>
                  <p className="text-text-muted">Gas Efficiency</p>
                  <p className="text-success font-medium">+{translationResult.optimizationMetrics.gasEfficiency}%</p>
                </div>
                <div>
                  <p className="text-text-muted">Verification Time</p>
                  <p className="text-success font-medium">-{translationResult.optimizationMetrics.verificationTime}%</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Usage Stats */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-medium text-text mb-4">Translation Credits</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-muted">Used this month</span>
                  <span className="text-text">847 / 1000</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '84.7%' }}></div>
                </div>
              </div>
              <div className="text-xs text-text-muted">
                Resets on February 1st
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-medium text-text mb-4">Pricing</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Standard rate</span>
                <span className="text-text">$0.01 per instruction</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Volume discount (10k+)</span>
                <span className="text-text">$0.005 per instruction</span>
              </div>
              <div className="pt-2 border-t border-border">
                <div className="flex justify-between">
                  <span className="text-text-muted">Your rate</span>
                  <span className="text-success font-medium">$0.005</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Translations */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-medium text-text mb-4">Recent Translations</h3>
            <div className="space-y-3">
              {recentTranslations.map(translation => (
                <div key={translation.id} className="p-3 bg-surface-elevated rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="font-medium">{translation.source}</span>
                      <ArrowRight className="w-3 h-3 text-text-muted" />
                      <span className="font-medium">{translation.target}</span>
                    </div>
                    <span className="text-xs text-text-muted">{formatTimeAgo(translation.timestamp)}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-text-muted">
                    <span>{translation.instructionCount} instructions</span>
                    <span>${translation.cost}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ISATranslation