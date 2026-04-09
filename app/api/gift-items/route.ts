import { NextResponse } from 'next/server'
import { getGiftItemsFromDb, getGiftItemsByCategoryFromDb, getGiftItemCategoriesFromDb } from '@/lib/data/db-helpers'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const categoriesOnly = searchParams.get('categories')

    if (categoriesOnly === 'true') {
      const categories = getGiftItemCategoriesFromDb()
      return NextResponse.json(categories)
    }

    let giftItems

    if (category) {
      giftItems = getGiftItemsByCategoryFromDb(category)
    } else {
      giftItems = getGiftItemsFromDb()
    }

    return NextResponse.json(giftItems)
  } catch (error) {
    console.error('Error fetching gift items:', error)
    return NextResponse.json({ error: 'Failed to fetch gift items' }, { status: 500 })
  }
}
