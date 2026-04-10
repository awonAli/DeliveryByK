// app/api/categories/route.ts
import { NextResponse } from 'next/server'
import { getAllCategories } from '@/lib/db.categories.mysql'

export async function GET() {
  try {
    const categories = await getAllCategories()
    return NextResponse.json(categories)
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to load categories' },
      { status: 500 }
    )
  }
}