import React, { useState } from 'react'
import { 
  Book, 
  Code2, 
  Copy, 
  ExternalLink, 
  CheckCircle2, 
  Terminal,
  FileCode,
  Download,
  Play
} from 'lucide-react'

const SDKIntegration = () => {
  const [selectedFramework, setSelectedFramework] = useState('typescript')
  const [copiedCode, setCopiedCode] = useState('')

  const frameworks = [
    { 
      id: 'typescript', 
      name: 'TypeScript', 
      description: 'For EVM-based protocols using ethers.js',
      icon: '🔷'
    },
    { 
      id: 'rust', 
      name: 'Rust', 
      description: 'For Solana protocols using Anchor framework',
      icon: '🦀'
    }
  ]

  const codeExamples = {
    typescript: {
      installation: `npm install @proofguard/sdk ethers@^6.0.0

# or
yarn add @proofguard/sdk ethers@^6.0.0`,
      
      initialization: `import { ProofGuardSDK } from '@proofguard/sdk'
import { ethers } from 'ethers'

// Initialize with your API key
const sdk = new ProofGuardSDK({
  apiKey: process.env.PROOFGUARD_API_KEY,
  network: 'arbitrum-one', // or 'arbitrum-goerli' for testnet
  provider: new ethers.JsonRpcProvider(RPC_URL)
})`,

      deployment: `// Deploy dispute resolution contract
const disputeContract = await sdk.deploy({
  challengeWindow: 3600, // 1 hour in seconds
  bondAmount: ethers.parseEther('1.0'), // 1 ETH bond
  supportedISAs: ['EVM', 'SVM'],
  optimizationLevel: 'VERIFICATION'
})

console.log('Contract deployed at:', disputeContract.address)`,

      dispute: `// Initialize a dispute
const dispute = await sdk.initiateDispute({
  contractAddress: disputeContract.address,
  instructionHash: '0x123...abc',
  claimedPlaintext: '0x456...def',
  relayerAddress: '0x789...ghi'
})

// Monitor dispute progress
dispute.on('challengeSubmitted', (round, state) => {
  console.log(\`Round \${round}: State \${state}\`)
})

dispute.on('resolved', (outcome) => {
  console.log('Dispute resolved:', outcome)
})`
    },

    rust: {
      installation: `# Add to Cargo.toml
[dependencies]
proofguard-sdk = "0.1.0"
anchor-lang = "0.29.0"
solana-sdk = "1.16.0"`,

      initialization: `use proofguard_sdk::{ProofGuardSDK, Network};
use anchor_lang::prelude::*;

// Initialize SDK
let sdk = ProofGuardSDK::new(
    env::var("PROOFGUARD_API_KEY")?,
    Network::SolanaMainnet
)?;`,

      deployment: `// Deploy dispute program
let dispute_program = sdk.deploy_program(DeployConfig {
    challenge_window: 3600,
    bond_amount: 1_000_000_000, // 1 SOL in lamports
    supported_isas: vec![ISA::SVM, ISA::EVM],
    optimization_level: OptimizationLevel::Verification,
})?;

println!("Program deployed: {}", dispute_program.program_id());`,

      dispute: `// Initialize dispute
let dispute = sdk.initiate_dispute(InitiateDisputeParams {
    program_id: dispute_program.program_id(),
    instruction_hash: hash,
    claimed_plaintext: plaintext,
    relayer_pubkey,
})?;

// Listen for events
while let Some(event) = dispute.next_event().await? {
    match event {
        DisputeEvent::ChallengeSubmitted { round, state } => {
            println!("Round {}: State {:?}", round, state);
        }
        DisputeEvent::Resolved { outcome } => {
            println!("Dispute resolved: {:?}", outcome);
            break;
        }
    }
}`
    }
  }

  const quickStartSteps = [
    {
      title: 'Install SDK',
      description: 'Add ProofGuard SDK to your project dependencies',
      icon: Download
    },
    {
      title: 'Initialize Client',
      description: 'Configure SDK with your API key and network',
      icon: Code2
    },
    {
      title: 'Deploy Contract',
      description: 'Deploy gas-optimized dispute resolution contracts',
      icon: FileCode
    },
    {
      title: 'Test Integration',
      description: 'Run end-to-end tests with simulated disputes',
      icon: Play
    }
  ]

  const templates = [
    {
      name: 'Basic Dispute Resolution',
      description: 'Simple binary search challenge game template',
      chains: ['Arbitrum', 'Optimism'],
      gasOptimization: '60%',
      auditStatus: 'Trail of Bits Audited'
    },
    {
      name: 'Cross-Chain Bridge',
      description: 'Template for cross-chain state verification',
      chains: ['Arbitrum', 'Base', 'Optimism'],
      gasOptimization: '45%',
      auditStatus: 'Trail of Bits Audited'
    },
    {
      name: 'Oracle Disputes',
      description: 'Specialized template for price feed disputes',
      chains: ['Arbitrum', 'Polygon'],
      gasOptimization: '70%',
      auditStatus: 'Internal Review'
    },
    {
      name: 'Rollup Verification',
      description: 'Template for L2 rollup fraud proofs',
      chains: ['Arbitrum', 'Optimism', 'Base'],
      gasOptimization: '55%',
      auditStatus: 'Trail of Bits Audited'
    }
  ]

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(''), 2000)
  }

  const CodeBlock = ({ code, id, title }) => (
    <div className="bg-surface-elevated rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        <span className="text-sm font-medium text-text-muted">{title}</span>
        <button
          onClick={() => copyToClipboard(code, id)}
          className="flex items-center space-x-1 text-xs text-text-muted hover:text-text transition-colors"
        >
          {copiedCode === id ? (
            <CheckCircle2 className="w-4 h-4 text-success" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
          <span>{copiedCode === id ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-4 text-sm font-mono text-text overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-text mb-2">SDK Integration</h1>
        <p className="text-text-muted leading-7">Pre-built SDKs and templates for integrating fraud-proof dispute resolution into your protocol.</p>
      </div>

      {/* Quick Start */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h2 className="text-2xl font-medium text-text mb-6">Quick Start Guide</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStartSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-medium text-text mb-2">{step.title}</h3>
                <p className="text-sm text-text-muted">{step.description}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Code Examples */}
        <div className="lg:col-span-2 space-y-6">
          {/* Framework Selection */}
          <div className="flex space-x-2">
            {frameworks.map(framework => (
              <button
                key={framework.id}
                onClick={() => setSelectedFramework(framework.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 ${
                  selectedFramework === framework.id
                    ? 'bg-primary text-white'
                    : 'bg-surface-elevated text-text-muted hover:text-text hover:bg-surface'
                }`}
              >
                <span>{framework.icon}</span>
                <span>{framework.name}</span>
              </button>
            ))}
          </div>

          <p className="text-sm text-text-muted">
            {frameworks.find(f => f.id === selectedFramework)?.description}
          </p>

          {/* Code Examples */}
          <div className="space-y-6">
            <CodeBlock
              code={codeExamples[selectedFramework].installation}
              id={`${selectedFramework}-install`}
              title="Installation"
            />

            <CodeBlock
              code={codeExamples[selectedFramework].initialization}
              id={`${selectedFramework}-init`}
              title="Initialization"
            />

            <CodeBlock
              code={codeExamples[selectedFramework].deployment}
              id={`${selectedFramework}-deploy`}
              title="Contract Deployment"
            />

            <CodeBlock
              code={codeExamples[selectedFramework].dispute}
              id={`${selectedFramework}-dispute`}
              title="Dispute Resolution"
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Resources */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-medium text-text mb-4">Resources</h3>
            <div className="space-y-3">
              <a
                href="#"
                className="flex items-center space-x-3 p-3 bg-surface-elevated rounded-lg hover:bg-surface transition-colors group"
              >
                <Book className="w-5 h-5 text-accent" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-text group-hover:text-accent">API Documentation</p>
                  <p className="text-xs text-text-muted">Complete SDK reference</p>
                </div>
                <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-accent" />
              </a>

              <a
                href="#"
                className="flex items-center space-x-3 p-3 bg-surface-elevated rounded-lg hover:bg-surface transition-colors group"
              >
                <Code2 className="w-5 h-5 text-accent" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-text group-hover:text-accent">Example Repository</p>
                  <p className="text-xs text-text-muted">Full integration examples</p>
                </div>
                <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-accent" />
              </a>

              <a
                href="#"
                className="flex items-center space-x-3 p-3 bg-surface-elevated rounded-lg hover:bg-surface transition-colors group"
              >
                <Terminal className="w-5 h-5 text-accent" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-text group-hover:text-accent">CLI Tool</p>
                  <p className="text-xs text-text-muted">Command-line interface</p>
                </div>
                <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-accent" />
              </a>
            </div>
          </div>

          {/* API Key */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-medium text-text mb-4">API Key</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Your API Key</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="password"
                    value="pg_live_3f2d1c9b8a7e6f5d4c3b2a1f0e9d8c7b"
                    readOnly
                    className="flex-1 px-3 py-2 bg-surface-elevated border border-border rounded text-text font-mono text-sm"
                  />
                  <button
                    onClick={() => copyToClipboard('pg_live_3f2d1c9b8a7e6f5d4c3b2a1f0e9d8c7b', 'api-key')}
                    className="p-2 text-text-muted hover:text-text hover:bg-surface-elevated rounded transition-colors"
                  >
                    {copiedCode === 'api-key' ? (
                      <CheckCircle2 className="w-4 h-4 text-success" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              <p className="text-xs text-text-muted">
                Keep your API key secure and never expose it in client-side code.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Templates */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h2 className="text-2xl font-medium text-text mb-6">Gas-Optimized Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {templates.map((template, index) => (
            <div key={index} className="bg-surface-elevated rounded-lg p-6 hover:bg-surface transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-medium text-text mb-2">{template.name}</h3>
                  <p className="text-sm text-text-muted">{template.description}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  template.auditStatus === 'Trail of Bits Audited'
                    ? 'bg-success/10 text-success'
                    : 'bg-warning/10 text-warning'
                }`}>
                  {template.auditStatus}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {template.chains.map(chain => (
                    <span key={chain} className="px-2 py-1 bg-accent/10 text-accent rounded text-xs font-medium">
                      {chain}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-muted">Gas optimization:</span>
                  <span className="text-success font-medium">-{template.gasOptimization}</span>
                </div>

                <button className="w-full mt-4 bg-primary text-white py-2 rounded-lg hover:bg-primary-hover transition-colors font-medium">
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SDKIntegration