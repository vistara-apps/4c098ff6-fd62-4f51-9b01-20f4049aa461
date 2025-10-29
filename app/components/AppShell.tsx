'use client'

import { type ReactNode } from 'react'
import { Navigation } from './Navigation'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <Navigation />
      <main className="pb-20">
        {children}
      </main>
    </div>
  )
}
