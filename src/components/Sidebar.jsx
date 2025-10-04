import React from 'react'
import { 
  LayoutDashboard, 
  Users, 
  Shield, 
  Code2, 
  Book, 
  Settings,
  Zap
} from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'marketplace', name: 'Relayer Marketplace', icon: Users },
    { id: 'disputes', name: 'Dispute Monitor', icon: Shield },
    { id: 'translation', name: 'ISA Translation', icon: Code2 },
    { id: 'sdk', name: 'SDK Integration', icon: Book },
    { id: 'settings', name: 'Settings', icon: Settings },
  ]

  return (
    <div className="w-72 bg-surface border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-text">ProofGuard</h1>
            <p className="text-xs text-text-muted">Fraud-proof protocols</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-150 ${
                activeTab === item.id
                  ? 'bg-primary text-white shadow-glow'
                  : 'text-text-muted hover:text-text hover:bg-surface-elevated'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.name}</span>
            </button>
          )
        })}
      </nav>

      {/* Account Info */}
      <div className="p-4 border-t border-border">
        <div className="bg-surface-elevated rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-text-muted uppercase tracking-wide">Plan</span>
            <span className="text-xs bg-primary px-2 py-1 rounded text-white font-medium">FREE</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-text-muted">Disputes Used</span>
              <span className="text-sm text-text">3/5</span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
          <button className="w-full mt-3 bg-gradient-to-r from-primary to-accent text-white text-sm font-medium py-2 rounded-lg hover:opacity-90 transition-opacity">
            Upgrade Plan
          </button>
        </div>
      </div>
    </div>
  )
}

export default Sidebar