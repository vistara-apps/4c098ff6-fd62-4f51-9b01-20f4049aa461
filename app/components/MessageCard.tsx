'use client'

import { Shield, CheckCircle2, Clock } from 'lucide-react'

interface Message {
  id: string
  senderFid: string
  senderBasename: string
  content: string
  timestamp: Date
  verified: boolean
  status: 'pending' | 'delivered' | 'failed'
}

interface MessageCardProps {
  message: Message
}

export function MessageCard({ message }: MessageCardProps) {
  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / 3600000)
    
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="p-4 bg-surface rounded-lg border border-fg/10 hover:border-primary/30 transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-xs font-medium text-primary">
            {message.senderBasename.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-fg">
                {message.senderBasename}
              </span>
              {message.verified && (
                <Shield className="w-4 h-4 text-accent" />
              )}
            </div>
            <div className="text-xs text-fg/60">FID: {message.senderFid}</div>
          </div>
        </div>
        <div className="text-xs text-fg/60">
          {formatTime(message.timestamp)}
        </div>
      </div>

      {/* Content */}
      <p className="text-sm text-fg/80 mb-3">
        {message.content}
      </p>

      {/* Status */}
      <div className="flex items-center gap-2">
        {message.status === 'delivered' && (
          <>
            <CheckCircle2 className="w-4 h-4 text-accent" />
            <span className="text-xs text-accent">Delivered</span>
          </>
        )}
        {message.status === 'pending' && (
          <>
            <Clock className="w-4 h-4 text-fg/60" />
            <span className="text-xs text-fg/60">Pending</span>
          </>
        )}
      </div>
    </div>
  )
}
