import { getFeaturedProducts } from '@/lib/data/products'
import { ProductCarousel } from '@/components/product/product-carousel'

export async function FeaturedProducts() {
  const products = await getFeaturedProducts()

  return (
    <ProductCarousel
      title="Top Picks"
      subtitle="Our most loved products across all categories"
      products={products}
    />
  )
}
