'use client'

import { useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Send, User } from 'lucide-react'

export default function SMSPage() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)

  const handleSend = async () => {
    if (!phoneNumber || !message) return
    
    setIsSending(true)
    // Simulate sending
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSending(false)
    
    // Reset form
    setPhoneNumber('')
    setMessage('')
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-bg px-4 py-6">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-fg mb-2">
              Onchain SMS Gateway
            </h1>
            <p className="text-sm text-fg/60">
              Send SMS messages with your Farcaster identity
            </p>
          </div>

          {/* Identity Card */}
          <div className="mb-6 p-4 bg-surface rounded-lg border border-fg/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-medium text-fg">Your Identity</div>
                <div className="text-xs text-fg/60">@username.base.eth</div>
              </div>
            </div>
          </div>

          {/* SMS Form */}
          <div className="space-y-4 mb-6">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-fg mb-2">
                Recipient Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="w-full px-4 py-3 bg-surface border border-fg/10 rounded-lg text-fg placeholder:text-fg/40 focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-fg mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message here..."
                rows={6}
                className="w-full px-4 py-3 bg-surface border border-fg/10 rounded-lg text-fg placeholder:text-fg/40 focus:outline-none focus:border-primary transition-colors resize-none"
              />
              <div className="mt-2 text-xs text-fg/60 text-right">
                {message.length} / 160 characters
              </div>
            </div>
          </div>

          {/* Cost Info */}
          <div className="mb-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-fg/80">Cost per message</span>
              <span className="font-semibold text-primary">$0.05</span>
            </div>
          </div>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!phoneNumber || !message || isSending}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-white rounded-lg font-medium hover:bg-primary-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
            {isSending ? 'Sending...' : 'Send SMS'}
          </button>
        </div>
      </div>
    </AppShell>
  )
}
