import { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { Gift, ArrowRight } from 'lucide-react'
import { getCategoryBySlug } from '@/lib/data/categories'
import { getProductsByCategory } from '@/lib/data/products'
import { ProductGrid } from '@/components/product/product-grid'
import { ProductFilters, ProductFiltersSidebar } from '@/components/product/product-filters'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Gifts | Deliverbyk',
  description: 'Curated gift sets and customizable gift bags for every occasion. Build your perfect gift.',
}

interface GiftsPageProps {
  searchParams: Promise<{
    subcategory?: string
    price?: string
    sort?: string
  }>
}

export default async function GiftsPage({ searchParams }: GiftsPageProps) {
  const params = await searchParams
  const category = getCategoryBySlug('gifts')!
  
  let products = await getProductsByCategory('gifts')

  // Filter by subcategory (only show ready sets by default)
  if (params.subcategory && params.subcategory !== 'custom') {
    products = products.filter((p) => p.subcategory === params.subcategory)
  }

  // Filter by price
  if (params.price) {
    const [min, max] = params.price.split('-').map(Number)
    products = products.filter((p) => p.price >= min && p.price <= max)
  }

  // Sort
  if (params.sort) {
    switch (params.sort) {
      case 'price-asc':
        products = [...products].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        products = [...products].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        products = [...products].sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">{category.name}</h1>
        <p className="mt-2 text-muted-foreground">{category.description}</p>
      </div>

      {/* Build Your Own CTA */}
      <div className="mb-8 p-6 rounded-lg border bg-secondary/50">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-foreground text-background">
              <Gift className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Build Your Own Gift Bag</h2>
              <p className="text-muted-foreground">
                Choose 5-7 items to create a personalized gift
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href="/gifts/build">
              Start Building
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters (Desktop) */}
        <Suspense fallback={null}>
          <ProductFiltersSidebar
            subcategories={category.subcategories?.filter((s) => s.slug !== 'custom')}
            categorySlug="gifts"
          />
        </Suspense>

        {/* Main Content */}
        <div className="flex-1">
          <Suspense fallback={null}>
            <ProductFilters
              subcategories={category.subcategories?.filter((s) => s.slug !== 'custom')}
              categorySlug="gifts"
            />
          </Suspense>

          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  )
}
