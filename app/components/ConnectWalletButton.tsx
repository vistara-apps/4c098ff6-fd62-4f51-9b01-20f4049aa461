'use client'

import { useState } from 'react'
import { Wallet } from 'lucide-react'

export function ConnectWalletButton() {
  const [isConnected, setIsConnected] = useState(false)

  const handleConnect = () => {
    // This will be replaced with actual OnchainKit ConnectWallet
    setIsConnected(!isConnected)
  }

  return (
    <button
      onClick={handleConnect}
      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-light transition-colors"
    >
      <Wallet className="w-5 h-5" />
      {isConnected ? 'Connected' : 'Connect Wallet'}
    </button>
  )
}
