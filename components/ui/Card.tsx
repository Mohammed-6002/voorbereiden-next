// UITLEG:
// Card component.
//
// GEBRUIK:
// <Card title="Titel">Content</Card>

import React from 'react'

interface CardProps {
  title?: string
  children: React.ReactNode
}

export const Card = ({ title, children }: CardProps) => (
  <div className="bg-white border rounded-lg p-4 shadow-sm">
    {title && <h3 className="font-semibold mb-2">{title}</h3>}
    {children}
  </div>
)
