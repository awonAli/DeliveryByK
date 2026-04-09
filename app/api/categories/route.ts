import { NextResponse } from 'next/server'
import { getCategoriesFromDb } from '@/lib/data/db-helpers'

export async function GET() {
  try {
    const categories = getCategoriesFromDb()
    return NextResponse.json(categories)
  } catch (error) {
    console.error('Error fetching categories:', error)
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 })
  }
}
