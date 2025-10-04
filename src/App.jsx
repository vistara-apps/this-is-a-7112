import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import RelayerMarketplace from './components/RelayerMarketplace'
import DisputeMonitor from './components/DisputeMonitor'
import ISATranslation from './components/ISATranslation'
import SDKIntegration from './components/SDKIntegration'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'marketplace':
        return <RelayerMarketplace />
      case 'disputes':
        return <DisputeMonitor />
      case 'translation':
        return <ISATranslation />
      case 'sdk':
        return <SDKIntegration />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-bg text-text">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          {renderContent()}
        </div>
      </main>
    </div>
  )
}

export default App