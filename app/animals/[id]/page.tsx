// UITLEG:
// Detailpagina met dynamische route [id].
// Gebruikt findUnique om één record op te halen.
// Toont details van één animal.

import { db } from '@/lib/db'
import { Card } from '@/components/ui/Card'

interface Params {
  params: { id: string }
}

export default async function AnimalDetailPage({ params }: Params) {
  const animal = await db.animal.findUnique({
    where: { id: params.id }
  })

  if (!animal) return null

  return (
    <div className="p-6">
      <Card title={animal.name}>
        <p>Age: {animal.age}</p>
        <p>Weight: {animal.weight}</p>
      </Card>
    </div>
  )
}