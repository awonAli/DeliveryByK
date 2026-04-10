import { NextResponse } from 'next/server'
import { getGiftItemById, updateGiftItem, deleteGiftItem } from '@/lib/db.gift-items.mysql'

export async function GET(
  request: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = await context.params
    const item = await getGiftItemById(id)

    if (!item) {
      return NextResponse.json({ error: 'Gift item not found' }, { status: 404 })
    }

    return NextResponse.json(item)
  } catch (error) {
    console.error('Error fetching gift item:', error)
    return NextResponse.json({ error: 'Failed to fetch gift item' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  context: { params: { id: string } }
) {
  try {
    console.log('Updating gift item with ID:', context.params.id)
    const { id } = await context.params
    const body = await request.json()

    const item = await updateGiftItem(id, body)

    if (!item) {
      return NextResponse.json({ error: 'Gift item not found' }, { status: 404 })
    }

    return NextResponse.json(item)
  } catch (error) {
    console.error('Error updating gift item:', error)
    return NextResponse.json({ error: 'Failed to update gift item' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params
    const success = await deleteGiftItem(id)

    if (!success) {
      return NextResponse.json({ error: 'Gift item not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting gift item:', error)
    return NextResponse.json({ error: 'Failed to delete gift item' }, { status: 500 })
  }
}