import { NextResponse } from 'next/server'
import { getGiftItemById, updateGiftItem, deleteGiftItem } from '@/lib/db_temp'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const item = getGiftItemById(id)
    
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
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const item = updateGiftItem(id, body)
    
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
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const success = deleteGiftItem(id)
    
    if (!success) {
      return NextResponse.json({ error: 'Gift item not found' }, { status: 404 })
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting gift item:', error)
    return NextResponse.json({ error: 'Failed to delete gift item' }, { status: 500 })
  }
}
