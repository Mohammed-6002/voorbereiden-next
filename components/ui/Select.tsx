// UITLEG:
// Select component.
//
// GEBRUIK:
// <Select value={v} onChange={...}>...</Select>

import React from 'react'

export const Select = (props: React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <select {...props} className={`border px-3 py-2 rounded ${props.className ?? ''}`} />
)
