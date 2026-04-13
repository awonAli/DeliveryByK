import { NextResponse } from 'next/server'
import {
  getProductByIdFromDb,
  getRelatedProductsFromDb
} from '@/lib/data/db-helpers'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { searchParams } = new URL(request.url)
    const includeRelated = searchParams.get('related')

    // ✅ FIX: await here
    const product = await getProductByIdFromDb(id)

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    if (includeRelated === 'true') {
      // ✅ FIX: await here
      const relatedProducts = await getRelatedProductsFromDb(id)

      return NextResponse.json({
        product,
        relatedProducts
      })
    }

    return NextResponse.json(product)

  } catch (error) {
    console.error('Error fetching product:', error)

    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}