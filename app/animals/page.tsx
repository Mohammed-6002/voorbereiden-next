// UITLEG:
// Overzichtspagina van alle animals.
// Haalt data server-side op met findMany.
// Geeft data door aan UI componenten.

import { db } from '@/lib/db'
import { Card } from '@/components/ui/Card'
import { AnimalSearch } from '@/components/AnimalSearch'

export default async function AnimalsPage() {
  const animals = await db.animal.findMany()

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-bold">Animals</h1>
      <AnimalSearch />
      {animals.map((a) => (
        <Card key={a.id} title={a.name}>
          <p>Age: {a.age}</p>
          <p>Weight: {a.weight}</p>
        </Card>
      ))}
    </div>
  )
}