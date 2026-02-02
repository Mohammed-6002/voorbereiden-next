// UITLEG:
// API route die JSON data teruggeeft.
// Haalt data op uit de database met findMany.
// Wordt gebruikt voor data-uitwisseling of debugging.

import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const animals = await db.animal.findMany()
  return NextResponse.json(animals)
}