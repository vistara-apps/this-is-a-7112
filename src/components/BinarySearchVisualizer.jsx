import React from 'react'
import { ChevronRight, CheckCircle2, XCircle, Clock } from 'lucide-react'

const BinarySearchVisualizer = ({ dispute }) => {
  const generateBinarySearchSteps = () => {
    const { binarySearchTree, round, totalRounds, status } = dispute
    const { totalInstructions, currentRange, finalInstruction } = binarySearchTree
    
    const steps = []
    let start = 0
    let end = totalInstructions
    
    for (let i = 1; i <= Math.min(round, totalRounds); i++) {
      const mid = Math.floor((start + end) / 2)
      const isCurrentRound = i === round && status === 'active'
      const isFinalRound = i === totalRounds && (status === 'resolved' || status === 'slashed')
      const isCompleted = i < round || status === 'resolved' || status === 'slashed'
      
      steps.push({
        round: i,
        range: { start, end },
        midpoint: mid,
        isCurrentRound,
        isFinalRound,
        isCompleted,
        finalInstruction: isFinalRound ? finalInstruction : null
      })
      
      // Simulate binary search progression
      if (finalInstruction !== undefined) {
        if (finalInstruction <= mid) {
          end = mid
        } else {
          start = mid + 1
        }
      } else if (currentRange) {
        // Use current range for active disputes
        if (i === round - 1) {
          start = currentRange.start
          end = currentRange.end
        }
      } else {
        // Default progression for demonstration
        if (i % 2 === 0) {
          end = mid
        } else {
          start = mid + 1
        }
      }
    }
    
    return steps
  }

  const steps = generateBinarySearchSteps()

  const getStepStatus = (step) => {
    if (step.isFinalRound) {
      return dispute.outcome === 'challenger_wins' ? 'success' : 'error'
    }
    if (step.isCompleted) return 'completed'
    if (step.isCurrentRound) return 'active'
    return 'pending'
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return <CheckCircle2 className="w-5 h-5 text-success" />
      case 'error': return <XCircle className="w-5 h-5 text-error" />
      case 'completed': return <CheckCircle2 className="w-5 h-5 text-accent" />
      case 'active': return <Clock className="w-5 h-5 text-warning animate-pulse" />
      default: return <div className="w-5 h-5 rounded-full border-2 border-text-muted" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'bg-success/10 border-success/20 text-success'
      case 'error': return 'bg-error/10 border-error/20 text-error'
      case 'completed': return 'bg-accent/10 border-accent/20 text-accent'
      case 'active': return 'bg-warning/10 border-warning/20 text-warning'
      default: return 'bg-surface-elevated border-border text-text-muted'
    }
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-medium text-text">Binary Search Progression</h3>
        <div className="text-sm text-text-muted">
          Total Instructions: {dispute.binarySearchTree.totalInstructions}
        </div>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => {
          const status = getStepStatus(step)
          return (
            <div key={step.round} className="flex items-center space-x-4">
              {/* Step Icon */}
              <div className="flex-shrink-0">
                {getStatusIcon(status)}
              </div>

              {/* Step Content */}
              <div className={`flex-1 p-4 rounded-lg border transition-all duration-200 ${getStatusColor(status)}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Round {step.round}</span>
                  <span className="text-xs opacity-75">
                    Range: {step.range.start} - {step.range.end}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <span>Midpoint: <span className="font-mono font-medium">{step.midpoint}</span></span>
                    {step.finalInstruction !== null && (
                      <span>Final: <span className="font-mono font-medium">{step.finalInstruction}</span></span>
                    )}
                  </div>
                  
                  {/* Visual Range Indicator */}
                  <div className="relative">
                    <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-current opacity-30 rounded-full"
                        style={{
                          marginLeft: `${(step.range.start / dispute.binarySearchTree.totalInstructions) * 100}%`,
                          width: `${((step.range.end - step.range.start) / dispute.binarySearchTree.totalInstructions) * 100}%`
                        }}
                      />
                    </div>
                    <div 
                      className="absolute top-0 w-0.5 h-2 bg-current"
                      style={{
                        left: `${(step.midpoint / dispute.binarySearchTree.totalInstructions) * 100}%`
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Arrow */}
              {index < steps.length - 1 && (
                <div className="flex-shrink-0">
                  <ChevronRight className="w-4 h-4 text-text-muted" />
                </div>
              )}
            </div>
          )
        })}
        
        {/* Next Steps Preview for Active Disputes */}
        {dispute.status === 'active' && dispute.round < dispute.totalRounds && (
          <div className="mt-6 p-4 bg-surface-elevated rounded-lg border border-dashed border-border">
            <div className="flex items-center space-x-2 text-sm text-text-muted">
              <Clock className="w-4 h-4" />
              <span>Next round will narrow the search to {Math.floor((steps[steps.length - 1]?.range.end - steps[steps.length - 1]?.range.start) / 2)} instructions</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BinarySearchVisualizer