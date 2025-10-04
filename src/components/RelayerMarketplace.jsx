import React, { useState } from 'react'
import { Search, Filter, Star, Shield, Clock, TrendingUp, ExternalLink } from 'lucide-react'

const RelayerMarketplace = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedChain, setSelectedChain] = useState('all')
  const [minReputation, setMinReputation] = useState(0)
  const [sortBy, setSortBy] = useState('reputation')

  const chains = [
    { id: 'all', name: 'All Chains' },
    { id: 'arbitrum', name: 'Arbitrum' },
    { id: 'optimism', name: 'Optimism' },
    { id: 'base', name: 'Base' },
    { id: 'polygon', name: 'Polygon' }
  ]

  const relayers = [
    {
      id: '1',
      address: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef12',
      reputation: 97.8,
      bondAmount: '25.5',
      uptime: 99.2,
      totalDisputes: 156,
      successfulChallenges: 12,
      slashedAmount: '0.0',
      supportedChains: ['arbitrum', 'optimism', 'base'],
      responseTime: '1.2s',
      lastActive: '2 minutes ago',
      verified: true
    },
    {
      id: '2',
      address: '0x3c4d5e6f7890abcdef1234567890abcdef123456',
      reputation: 96.4,
      bondAmount: '22.1',
      uptime: 98.7,
      totalDisputes: 142,
      successfulChallenges: 8,
      slashedAmount: '0.5',
      supportedChains: ['arbitrum', 'polygon'],
      responseTime: '0.8s',
      lastActive: '5 minutes ago',
      verified: true
    },
    {
      id: '3',
      address: '0x5e6f7890abcdef1234567890abcdef1234567890',
      reputation: 95.1,
      bondAmount: '18.3',
      uptime: 97.9,
      totalDisputes: 128,
      successfulChallenges: 15,
      slashedAmount: '1.2',
      supportedChains: ['optimism', 'base'],
      responseTime: '1.8s',
      lastActive: '12 minutes ago',
      verified: false
    },
    {
      id: '4',
      address: '0x7890abcdef1234567890abcdef1234567890abcd',
      reputation: 94.7,
      bondAmount: '30.2',
      uptime: 96.5,
      totalDisputes: 89,
      successfulChallenges: 22,
      slashedAmount: '2.1',
      supportedChains: ['arbitrum', 'optimism', 'base', 'polygon'],
      responseTime: '2.1s',
      lastActive: '1 hour ago',
      verified: true
    }
  ]

  const filteredRelayers = relayers
    .filter(relayer => {
      const matchesSearch = relayer.address.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesChain = selectedChain === 'all' || relayer.supportedChains.includes(selectedChain)
      const matchesReputation = relayer.reputation >= minReputation
      return matchesSearch && matchesChain && matchesReputation
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'reputation':
          return b.reputation - a.reputation
        case 'bond':
          return parseFloat(b.bondAmount) - parseFloat(a.bondAmount)
        case 'uptime':
          return b.uptime - a.uptime
        case 'disputes':
          return b.totalDisputes - a.totalDisputes
        default:
          return 0
      }
    })

  const getReputationColor = (reputation) => {
    if (reputation >= 95) return 'text-success'
    if (reputation >= 90) return 'text-warning'
    return 'text-error'
  }

  const getChainBadgeColor = (chain) => {
    const colors = {
      arbitrum: 'bg-blue-500/10 text-blue-400',
      optimism: 'bg-red-500/10 text-red-400',
      base: 'bg-blue-600/10 text-blue-300',
      polygon: 'bg-purple-500/10 text-purple-400'
    }
    return colors[chain] || 'bg-gray-500/10 text-gray-400'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-text mb-2">Relayer Marketplace</h1>
        <p className="text-text-muted leading-7">Discover and select trusted relayers for your protocol's offchain compute needs.</p>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search by address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface-elevated border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          {/* Chain Filter */}
          <select
            value={selectedChain}
            onChange={(e) => setSelectedChain(e.target.value)}
            className="px-4 py-2 bg-surface-elevated border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          >
            {chains.map(chain => (
              <option key={chain.id} value={chain.id} className="bg-surface-elevated">
                {chain.name}
              </option>
            ))}
          </select>

          {/* Reputation Filter */}
          <div>
            <label className="block text-xs font-medium text-text-muted mb-1">Min Reputation: {minReputation}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={minReputation}
              onChange={(e) => setMinReputation(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-surface-elevated border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          >
            <option value="reputation" className="bg-surface-elevated">Sort by Reputation</option>
            <option value="bond" className="bg-surface-elevated">Sort by Bond Amount</option>
            <option value="uptime" className="bg-surface-elevated">Sort by Uptime</option>
            <option value="disputes" className="bg-surface-elevated">Sort by Total Disputes</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-text-muted">
            Found {filteredRelayers.length} relayers matching your criteria
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filteredRelayers.map((relayer) => (
            <div key={relayer.id} className="bg-surface rounded-lg p-6 shadow-card hover:shadow-elevated transition-all duration-200">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                {/* Relayer Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-text font-medium">
                      {relayer.address.slice(0, 10)}...{relayer.address.slice(-8)}
                    </span>
                    {relayer.verified && (
                      <div className="flex items-center space-x-1 bg-verified/10 text-verified px-2 py-1 rounded text-xs font-medium">
                        <Shield className="w-3 h-3" />
                        <span>Verified</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {relayer.supportedChains.map(chain => (
                      <span key={chain} className={`px-2 py-1 rounded text-xs font-medium capitalize ${getChainBadgeColor(chain)}`}>
                        {chain}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-text-muted">Reputation</p>
                      <p className={`font-semibold ${getReputationColor(relayer.reputation)}`}>
                        {relayer.reputation}%
                      </p>
                    </div>
                    <div>
                      <p className="text-text-muted">Bond Amount</p>
                      <p className="text-text font-semibold">{relayer.bondAmount} ETH</p>
                    </div>
                    <div>
                      <p className="text-text-muted">Uptime</p>
                      <p className="text-text font-semibold">{relayer.uptime}%</p>
                    </div>
                    <div>
                      <p className="text-text-muted">Total Disputes</p>
                      <p className="text-text font-semibold">{relayer.totalDisputes}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 text-xs text-text-muted">
                    <span>Response time: {relayer.responseTime}</span>
                    <span>Last active: {relayer.lastActive}</span>
                    <span>Successful challenges: {relayer.successfulChallenges}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col space-y-2 lg:ml-6">
                  <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors font-medium">
                    Add to Protocol
                  </button>
                  <button className="px-4 py-2 border border-border text-text rounded-lg hover:bg-surface-elevated transition-colors font-medium flex items-center justify-center space-x-2">
                    <span>View Details</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RelayerMarketplace