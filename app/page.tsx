'use client'

import { useEffect, useState } from 'react'
import { AppShell } from './components/AppShell'
import { ConnectWalletButton } from './components/ConnectWalletButton'
import { FeatureCard } from './components/FeatureCard'
import { MessageSquare, Shield, Bell, Users } from 'lucide-react'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-bg">
        {/* Hero Section */}
        <div className="px-4 py-8 max-w-xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-fg mb-3">
              Onchain Comm Hub
            </h1>
            <p className="text-base text-fg/70 mb-6">
              Secure messaging and Farcaster alerts with onchain identity
            </p>
            <ConnectWalletButton />
          </div>

          {/* Features Grid */}
          <div className="space-y-4 mb-8">
            <FeatureCard
              icon={<MessageSquare className="w-6 h-6" />}
              title="Onchain SMS Gateway"
              description="Send SMS messages with Farcaster identity authentication"
              href="/sms"
            />
            
            <FeatureCard
              icon={<Shield className="w-6 h-6" />}
              title="Verifiable Identity"
              description="Attach Basename or FID to messages for enhanced trust"
              href="/messages"
            />
            
            <FeatureCard
              icon={<Bell className="w-6 h-6" />}
              title="Farcaster Alerts"
              description="Set up custom rules for interactive Frame alerts"
              href="/alerts"
            />
            
            <FeatureCard
              icon={<Users className="w-6 h-6" />}
              title="Social Collaboration"
              description="Manage group notifications with onchain governance"
              href="/community"
            />
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-4 p-6 bg-surface rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">0</div>
              <div className="text-sm text-fg/60">Messages Sent</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">0</div>
              <div className="text-sm text-fg/60">Active Alerts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">0</div>
              <div className="text-sm text-fg/60">Communities</div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
