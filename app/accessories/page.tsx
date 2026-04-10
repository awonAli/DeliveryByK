import { Metadata } from 'next'
import { Suspense } from 'react'
import { getCategoryBySlug } from '@/lib/data/categories'
import { getProductsByCategory, getProductsBySubcategory } from '@/lib/data/products'
import { ProductGrid } from '@/components/product/product-grid'
import { ProductFilters, ProductFiltersSidebar } from '@/components/product/product-filters'

export const metadata: Metadata = {
  title: 'Accessories | Deliverbyk',
  description: 'Premium perfumes, natural honey, and lifestyle essentials. Quality products delivered.',
}

interface AccessoriesPageProps {
  searchParams: Promise<{
    subcategory?: string
    price?: string
    sort?: string
  }>
}

export default async function AccessoriesPage({ searchParams }: AccessoriesPageProps) {
  const params = await searchParams

  const category = await getCategoryBySlug('accessories')

  if (!category) {
    throw new Error('Category not found')
  }

  let products = params.subcategory
    ? await getProductsBySubcategory('accessories', params.subcategory)
    : await getProductsByCategory('accessories')

  if (params.price) {
    const [min, max] = params.price.split('-').map(Number)
    products = products.filter((p) => p.price >= min && p.price <= max)
  }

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
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">{category.name}</h1>
        <p className="mt-2 text-muted-foreground">{category.description}</p>
      </div>

      <div className="flex gap-8">
        <Suspense fallback={null}>
          <ProductFiltersSidebar
            subcategories={category.subcategories}
            categorySlug="accessories"
          />
        </Suspense>

        <div className="flex-1">
          <Suspense fallback={null}>
            <ProductFilters
              subcategories={category.subcategories}
              categorySlug="accessories"
            />
          </Suspense>

          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  )
}