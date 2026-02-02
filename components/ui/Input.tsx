// UITLEG:
// Input component.
//
// GEBRUIK:
// <Input value={value} onChange={...} />

import React from 'react'

export const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input {...props} className={`border px-3 py-2 rounded ${props.className ?? ''}`} />
)
