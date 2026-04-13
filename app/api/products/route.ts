// app/api/products/route.ts

import { NextResponse } from 'next/server'
import {
  getProductsFromDb,
  getProductsByCategoryFromDb,
  getFeaturedProductsFromDb,
  getRelatedProductsFromDb
} from '@/lib/data/db-helpers'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const category = searchParams.get('category')
    const subcategory = searchParams.get('subcategory')
    const featured = searchParams.get('featured')
    const related = searchParams.get('related')
    const limit = searchParams.get('limit')

    let products

    if (featured === 'true') {
      products = await getFeaturedProductsFromDb()

    } else if (related) {
      products = await getRelatedProductsFromDb(
        related,
        limit ? parseInt(limit) : 4
      )

    } else if (category) {
      products = await getProductsByCategoryFromDb(category)

      if (subcategory) {
        products = products.filter(p => p.subcategory === subcategory)
      }

    } else {
      products = await getProductsFromDb()
    }

    return NextResponse.json(products)

  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}