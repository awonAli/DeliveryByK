import { NextResponse } from 'next/server'
import {
  getGiftItems,
  createGiftItem,
} from '@/lib/db.gift-items.mysql'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const items = await getGiftItems(category && category !== 'all' ? category : undefined)
    return NextResponse.json(items)
  } catch (error) {
    console.error('Error fetching gift items:', error)
    return NextResponse.json({ error: 'Failed to fetch gift items' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const item = await createGiftItem(body)
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error('Error creating gift item:', error)
    return NextResponse.json({ error: 'Failed to create gift item' }, { status: 500 })
  }
}
