import React, { useState } from 'react'
import { 
  Shield, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Activity, 
  TrendingUp,
  Eye,
  ExternalLink
} from 'lucide-react'
import BinarySearchVisualizer from './BinarySearchVisualizer'

const DisputeMonitor = () => {
  const [selectedDispute, setSelectedDispute] = useState(null)
  const [filter, setFilter] = useState('all')

  const disputes = [
    {
      id: 'DSP-001',
      protocol: 'DefiSwap Protocol',
      status: 'active',
      challenger: '0x742d35cc6e6b4db8f2a1c8e3b9f4a5d7c2e9b8f2a',
      relayer: '0x891c4d5e7f2b3a6c8d9e1f4a7b2c5d8e9f1a3b6c',
      round: 6,
      totalRounds: 9,
      timeLeft: '2h 34m',
      gasUsed: '0.034 ETH',
      bondAmount: '1.5 ETH',
      createdAt: '2024-01-15T10:30:00Z',
      binarySearchTree: {
        totalInstructions: 512,
        currentRange: { start: 192, end: 320 }
      }
    },
    {
      id: 'DSP-002',
      protocol: 'Oracle Bridge',
      status: 'resolved',
      challenger: '0x123a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a',
      relayer: '0x456b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b',
      round: 9,
      totalRounds: 9,
      outcome: 'challenger_wins',
      gasUsed: '0.067 ETH',
      bondAmount: '2.0 ETH',
      slashedAmount: '1.0 ETH',
      createdAt: '2024-01-15T08:15:00Z',
      resolvedAt: '2024-01-15T09:45:00Z',
      binarySearchTree: {
        totalInstructions: 512,
        finalInstruction: 287
      }
    },
    {
      id: 'DSP-003',
      protocol: 'Cross-Chain DEX',
      status: 'pending',
      challenger: '0x789c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c',
      relayer: '0x987d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d',
      round: 1,
      totalRounds: 12,
      timeLeft: '6h 12m',
      gasUsed: '0.012 ETH',
      bondAmount: '3.0 ETH',
      createdAt: '2024-01-15T11:20:00Z',
      binarySearchTree: {
        totalInstructions: 2048,
        currentRange: { start: 0, end: 2048 }
      }
    },
    {
      id: 'DSP-004',
      protocol: 'Lending Protocol',
      status: 'slashed',
      challenger: '0xabc1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9',
      relayer: '0xdef4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2',
      round: 7,
      totalRounds: 8,
      outcome: 'relayer_slashed',
      gasUsed: '0.089 ETH',
      bondAmount: '5.0 ETH',
      slashedAmount: '5.0 ETH',
      createdAt: '2024-01-14T16:45:00Z',
      resolvedAt: '2024-01-14T18:30:00Z',
      binarySearchTree: {
        totalInstructions: 256,
        finalInstruction: 143
      }
    }
  ]

  const filteredDisputes = disputes.filter(dispute => {
    if (filter === 'all') return true
    return dispute.status === filter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-warning bg-warning/10 border-warning/20'
      case 'resolved': return 'text-success bg-success/10 border-success/20'
      case 'pending': return 'text-accent bg-accent/10 border-accent/20'
      case 'slashed': return 'text-error bg-error/10 border-error/20'
      default: return 'text-text-muted bg-surface-elevated border-border'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <Activity className="w-4 h-4" />
      case 'resolved': return <CheckCircle2 className="w-4 h-4" />
      case 'pending': return <Clock className="w-4 h-4" />
      case 'slashed': return <AlertTriangle className="w-4 h-4" />
      default: return null
    }
  }

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const formatTimeAgo = (dateStr) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now - date
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
    
    if (diffHours > 0) {
      return `${diffHours}h ${diffMins}m ago`
    }
    return `${diffMins}m ago`
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-text mb-2">Dispute Monitor</h1>
        <p className="text-text-muted leading-7">Real-time monitoring of active disputes and binary search progression.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {['all', 'pending', 'active', 'resolved', 'slashed'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
              filter === status
                ? 'bg-primary text-white'
                : 'bg-surface-elevated text-text-muted hover:text-text hover:bg-surface'
            }`}
          >
            {status} ({disputes.filter(d => status === 'all' || d.status === status).length})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Disputes List */}
        <div className="space-y-4">
          {filteredDisputes.map((dispute) => (
            <div 
              key={dispute.id} 
              className={`bg-surface rounded-lg p-6 shadow-card hover:shadow-elevated transition-all duration-200 cursor-pointer border ${
                selectedDispute?.id === dispute.id ? 'border-primary' : 'border-transparent'
              }`}
              onClick={() => setSelectedDispute(dispute)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-medium border ${getStatusColor(dispute.status)}`}>
                    {getStatusIcon(dispute.status)}
                    <span className="capitalize">{dispute.status}</span>
                  </span>
                  <span className="text-sm font-medium text-text">{dispute.id}</span>
                </div>
                {dispute.timeLeft && (
                  <span className="text-xs text-text-muted">{dispute.timeLeft}</span>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-medium text-text">{dispute.protocol}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-text-muted">Challenger</p>
                    <p className="font-mono text-text">{formatAddress(dispute.challenger)}</p>
                  </div>
                  <div>
                    <p className="text-text-muted">Relayer</p>
                    <p className="font-mono text-text">{formatAddress(dispute.relayer)}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <span className="text-text-muted">Round: <span className="text-text font-medium">{dispute.round}/{dispute.totalRounds}</span></span>
                    <span className="text-text-muted">Gas: <span className="text-text font-medium">{dispute.gasUsed}</span></span>
                  </div>
                  <div className="text-text-muted">
                    {formatTimeAgo(dispute.createdAt)}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-border rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${(dispute.round / dispute.totalRounds) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dispute Details & Binary Search Visualizer */}
        <div className="space-y-6">
          {selectedDispute ? (
            <>
              {/* Dispute Details */}
              <div className="bg-surface rounded-lg p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-medium text-text">Dispute Details</h3>
                  <button className="p-2 text-text-muted hover:text-text hover:bg-surface-elevated rounded-lg transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-text-muted">Bond Amount</p>
                      <p className="text-text font-semibold">{selectedDispute.bondAmount}</p>
                    </div>
                    <div>
                      <p className="text-text-muted">Gas Used</p>
                      <p className="text-text font-semibold">{selectedDispute.gasUsed}</p>
                    </div>
                    {selectedDispute.slashedAmount && (
                      <div>
                        <p className="text-text-muted">Slashed Amount</p>
                        <p className="text-error font-semibold">{selectedDispute.slashedAmount}</p>
                      </div>
                    )}
                    {selectedDispute.outcome && (
                      <div>
                        <p className="text-text-muted">Outcome</p>
                        <p className={`font-semibold capitalize ${
                          selectedDispute.outcome === 'challenger_wins' ? 'text-success' : 'text-error'
                        }`}>
                          {selectedDispute.outcome.replace('_', ' ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <p className="text-text-muted text-sm">Timeline</p>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-text-muted">Created:</span> {formatTimeAgo(selectedDispute.createdAt)}</p>
                      {selectedDispute.resolvedAt && (
                        <p><span className="text-text-muted">Resolved:</span> {formatTimeAgo(selectedDispute.resolvedAt)}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Binary Search Visualizer */}
              <BinarySearchVisualizer dispute={selectedDispute} />
            </>
          ) : (
            <div className="bg-surface rounded-lg p-12 shadow-card text-center">
              <Eye className="w-12 h-12 text-text-muted mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text mb-2">Select a Dispute</h3>
              <p className="text-text-muted">Click on any dispute to view detailed information and binary search progression.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DisputeMonitor