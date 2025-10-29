'use client'

import { AppShell } from '../components/AppShell'
import { MessageCard } from '../components/MessageCard'
import { Shield, Inbox } from 'lucide-react'

const mockMessages = [
  {
    id: '1',
    senderFid: '9152',
    senderBasename: 'alice.base.eth',
    content: 'Hey! Just wanted to confirm our meeting tomorrow at 2pm.',
    timestamp: new Date(Date.now() - 3600000),
    verified: true,
    status: 'delivered' as const,
  },
  {
    id: '2',
    senderFid: '8421',
    senderBasename: 'bob.base.eth',
    content: 'Thanks for the update on the project. Looking forward to the demo!',
    timestamp: new Date(Date.now() - 7200000),
    verified: true,
    status: 'delivered' as const,
  },
]

export default function MessagesPage() {
  return (
    <AppShell>
      <div className="min-h-screen bg-bg px-4 py-6">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-fg mb-2">
              Verified Messages
            </h1>
            <p className="text-sm text-fg/60">
              Messages authenticated with onchain identity
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-surface rounded-lg border border-fg/10">
              <div className="flex items-center gap-2 mb-2">
                <Inbox className="w-4 h-4 text-primary" />
                <span className="text-xs text-fg/60">Total Messages</span>
              </div>
              <div className="text-2xl font-bold text-fg">{mockMessages.length}</div>
            </div>
            <div className="p-4 bg-surface rounded-lg border border-fg/10">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-accent" />
                <span className="text-xs text-fg/60">Verified</span>
              </div>
              <div className="text-2xl font-bold text-fg">
                {mockMessages.filter(m => m.verified).length}
              </div>
            </div>
          </div>

          {/* Messages List */}
          <div className="space-y-4">
            {mockMessages.map((message) => (
              <MessageCard key={message.id} message={message} />
            ))}
          </div>

          {/* Empty State */}
          {mockMessages.length === 0 && (
            <div className="text-center py-12">
              <Inbox className="w-12 h-12 text-fg/20 mx-auto mb-4" />
              <p className="text-fg/60">No messages yet</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
