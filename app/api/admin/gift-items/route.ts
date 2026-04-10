import { NextResponse } from 'next/server'
import { getAllGiftItems, createGiftItem, getGiftItemCategories } from '@/lib/db_temp'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const includeCategories = searchParams.get('includeCategories')
    
    let items = getAllGiftItems()
    
    if (category && category !== 'all') {
      items = items.filter(item => item.category === category)
    }
    
    if (includeCategories === 'true') {
      const categories = getGiftItemCategories()
      return NextResponse.json({ items, categories })
    }
    
    return NextResponse.json(items)
  } catch (error) {
    console.error('Error fetching gift items:', error)
    return NextResponse.json({ error: 'Failed to fetch gift items' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const item = createGiftItem(body)
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error('Error creating gift item:', error)
    return NextResponse.json({ error: 'Failed to create gift item' }, { status: 500 })
  }
}
