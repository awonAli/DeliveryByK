import { NextResponse } from 'next/server'
import { getGiftItems,getGiftItemsByCategory,getGiftItemCategories} from '@/lib/data/gift-items'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const type = searchParams.get('type')
  const category = searchParams.get('category')

  try {
    if (type === 'categories') {
      return NextResponse.json(await getGiftItemCategories())
    }

    if (category) {
      return NextResponse.json(await getGiftItemsByCategory(category))
    }

    return NextResponse.json(await getGiftItems())
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
  }
}