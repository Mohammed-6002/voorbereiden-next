// UITLEG:
// Client component met state.
//
// GEBRUIK:
// <AnimalSearch />

'use client'

import { useState } from 'react'
import { Input } from './ui/Input'
import { Button } from './ui/Button'

export function AnimalSearch() {
  const [term, setTerm] = useState('')

  return (
    <div className="flex gap-2">
      <Input value={term} onChange={(e) => setTerm(e.target.value)} />
      <Button onClick={() => console.log(term)}>Zoek</Button>
    </div>
  )
}
