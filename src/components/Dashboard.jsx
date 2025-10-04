import React from 'react'
import { 
  Shield, 
  Users, 
  Zap, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  CheckCircle2,
  Activity
} from 'lucide-react'

const Dashboard = () => {
  const stats = [
    {
      name: 'Active Disputes',
      value: '12',
      change: '+2.1%',
      changeType: 'increase',
      icon: Shield,
      color: 'text-warning'
    },
    {
      name: 'Verified Relayers',
      value: '147',
      change: '+5.2%',
      changeType: 'increase',
      icon: Users,
      color: 'text-success'
    },
    {
      name: 'Total Protocols',
      value: '89',
      change: '+12.5%',
      changeType: 'increase',
      icon: Zap,
      color: 'text-accent'
    },
    {
      name: 'Success Rate',
      value: '98.7%',
      change: '+0.3%',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'text-success'
    }
  ]

  const recentDisputes = [
    {
      id: 'DSP-001',
      protocol: 'DefiSwap Protocol',
      status: 'active',
      challenger: '0x742d...8f2a',
      relayer: '0x891c...d43b',
      round: '6/9',
      timeLeft: '2h 34m'
    },
    {
      id: 'DSP-002',
      protocol: 'Oracle Bridge',
      status: 'resolved',
      challenger: '0x123a...7f8c',
      relayer: '0x456b...9e2d',
      round: '9/9',
      outcome: 'challenger_wins'
    },
    {
      id: 'DSP-003',
      protocol: 'Cross-Chain DEX',
      status: 'pending',
      challenger: '0x789c...4a1b',
      relayer: '0x987d...6c5e',
      round: '1/12',
      timeLeft: '6h 12m'
    }
  ]

  const topRelayers = [
    {
      address: '0x1a2b...9f8e',
      reputation: 97.8,
      uptime: 99.2,
      disputes: 156,
      bondAmount: '25.5 ETH'
    },
    {
      address: '0x3c4d...7e6f',
      reputation: 96.4,
      uptime: 98.7,
      disputes: 142,
      bondAmount: '22.1 ETH'
    },
    {
      address: '0x5e6f...3d2c',
      reputation: 95.1,
      uptime: 97.9,
      disputes: 128,
      bondAmount: '18.3 ETH'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-warning bg-warning/10'
      case 'resolved': return 'text-success bg-success/10'
      case 'pending': return 'text-accent bg-accent/10'
      case 'slashed': return 'text-error bg-error/10'
      default: return 'text-text-muted bg-surface-elevated'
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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-text mb-2">Dashboard</h1>
        <p className="text-text-muted leading-7">Monitor your protocols, disputes, and relayer performance.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-text-muted uppercase tracking-wide">{stat.name}</p>
                  <p className="text-3xl font-semibold text-text mt-2">{stat.value}</p>
                  <p className={`text-sm mt-1 ${stat.changeType === 'increase' ? 'text-success' : 'text-error'}`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-surface-elevated ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Disputes */}
        <div className="bg-surface rounded-lg shadow-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-xl font-medium text-text">Recent Disputes</h3>
            <p className="text-sm text-text-muted mt-1">Latest dispute resolution activity</p>
          </div>
          <div className="divide-y divide-border">
            {recentDisputes.map((dispute) => (
              <div key={dispute.id} className="p-6 hover:bg-surface-elevated transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(dispute.status)}`}>
                      {getStatusIcon(dispute.status)}
                      <span className="capitalize">{dispute.status}</span>
                    </span>
                    <span className="text-sm font-medium text-text">{dispute.id}</span>
                  </div>
                  {dispute.timeLeft && (
                    <span className="text-xs text-text-muted">{dispute.timeLeft}</span>
                  )}
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-text font-medium">{dispute.protocol}</p>
                  <div className="flex justify-between text-xs text-text-muted">
                    <span>Challenger: {dispute.challenger}</span>
                    <span>Round {dispute.round}</span>
                  </div>
                  <div className="text-xs text-text-muted">
                    Relayer: {dispute.relayer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Relayers */}
        <div className="bg-surface rounded-lg shadow-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-xl font-medium text-text">Top Relayers</h3>
            <p className="text-sm text-text-muted mt-1">Highest performing operators</p>
          </div>
          <div className="divide-y divide-border">
            {topRelayers.map((relayer, index) => (
              <div key={relayer.address} className="p-6 hover:bg-surface-elevated transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <span className="text-sm font-medium text-text font-mono">{relayer.address}</span>
                  </div>
                  <span className="text-xs bg-success/10 text-success px-2 py-1 rounded">
                    {relayer.reputation}% reputation
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-text-muted">Uptime</p>
                    <p className="text-text font-medium">{relayer.uptime}%</p>
                  </div>
                  <div>
                    <p className="text-text-muted">Disputes</p>
                    <p className="text-text font-medium">{relayer.disputes}</p>
                  </div>
                  <div>
                    <p className="text-text-muted">Bond</p>
                    <p className="text-text font-medium">{relayer.bondAmount}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard