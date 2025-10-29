'use client'

import { useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Plus, Bell, TrendingDown, MessageSquare } from 'lucide-react'

const mockAlerts = [
  {
    id: '1',
    name: 'DAI Price Alert',
    trigger: 'Price drops below $0.99',
    action: 'Send SMS + Frame',
    active: true,
  },
  {
    id: '2',
    name: 'Farcaster Mentions',
    trigger: 'When mentioned in casts',
    action: 'Send Frame notification',
    active: true,
  },
]

export default function AlertsPage() {
  const [alerts] = useState(mockAlerts)

  return (
    <AppShell>
      <div className="min-h-screen bg-bg px-4 py-6">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-fg mb-2">
                Farcaster Alerts
              </h1>
              <p className="text-sm text-fg/60">
                Custom rules for interactive notifications
              </p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-light transition-colors">
              <Plus className="w-4 h-4" />
              New
            </button>
          </div>

          {/* Alert Cards */}
          <div className="space-y-4 mb-6">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 bg-surface rounded-lg border border-fg/10"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      {alert.name.includes('Price') ? (
                        <TrendingDown className="w-5 h-5 text-primary" />
                      ) : (
                        <MessageSquare className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-fg mb-1">
                        {alert.name}
                      </h3>
                      <p className="text-xs text-fg/60">{alert.trigger}</p>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    alert.active
                      ? 'bg-accent/10 text-accent'
                      : 'bg-fg/10 text-fg/60'
                  }`}>
                    {alert.active ? 'Active' : 'Inactive'}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-fg/60">
                  <Bell className="w-3 h-3" />
                  <span>{alert.action}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Create Alert CTA */}
          <div className="p-6 bg-surface rounded-lg border border-dashed border-fg/20 text-center">
            <Bell className="w-8 h-8 text-fg/40 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-fg mb-2">
              Create Your First Alert
            </h3>
            <p className="text-sm text-fg/60 mb-4">
              Set up custom rules to receive interactive Frame notifications
            </p>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-light transition-colors">
              <Plus className="w-4 h-4" />
              Create Alert Rule
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
