'use client'

import { AppShell } from '../components/AppShell'
import { Users, Shield, Bell, Plus } from 'lucide-react'

const mockCommunities = [
  {
    id: '1',
    name: 'Base Builders',
    members: 1234,
    alerts: 5,
    role: 'Admin',
  },
  {
    id: '2',
    name: 'DeFi Alerts',
    members: 567,
    alerts: 3,
    role: 'Member',
  },
]

export default function CommunityPage() {
  return (
    <AppShell>
      <div className="min-h-screen bg-bg px-4 py-6">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-fg mb-2">
                Communities
              </h1>
              <p className="text-sm text-fg/60">
                Collaborative alert management
              </p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-light transition-colors">
              <Plus className="w-4 h-4" />
              Create
            </button>
          </div>

          {/* Community Cards */}
          <div className="space-y-4 mb-6">
            {mockCommunities.map((community) => (
              <div
                key={community.id}
                className="p-4 bg-surface rounded-lg border border-fg/10 hover:border-primary/30 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-fg mb-1">
                        {community.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-fg/60">
                        <span>{community.members} members</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Bell className="w-3 h-3" />
                          {community.alerts} alerts
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    community.role === 'Admin'
                      ? 'bg-primary/10 text-primary'
                      : 'bg-fg/10 text-fg/60'
                  }`}>
                    {community.role}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-fg/60">
                  <Shield className="w-3 h-3" />
                  <span>Onchain governance enabled</span>
                </div>
              </div>
            ))}
          </div>

          {/* Info Card */}
          <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
            <h3 className="text-base font-semibold text-fg mb-2">
              How Communities Work
            </h3>
            <ul className="space-y-2 text-sm text-fg/70">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Collectively manage SMS notifications for shared events</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Onchain governance over message content and recipients</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Transparent and decentralized control</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
