'use client'

import Link from 'next/link'
import { type ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  href: string
}

export function FeatureCard({ icon, title, description, href }: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="block p-6 bg-surface rounded-lg border border-fg/10 hover:border-primary/50 transition-all group"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-fg mb-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-fg/60">
            {description}
          </p>
        </div>
        <ChevronRight className="w-5 h-5 text-fg/40 group-hover:text-primary transition-colors flex-shrink-0" />
      </div>
    </Link>
  )
}
