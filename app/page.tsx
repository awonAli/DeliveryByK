import { Hero } from '@/components/home/hero'
import { CategoryGrid } from '@/components/home/category-grid'
import { FeaturedProducts } from '@/components/home/featured-products'
import { GiftBuilderCTA } from '@/components/home/gift-builder-cta'
import { getProductsByCategory } from '@/lib/data/products'
import { ProductCarousel } from '@/components/product/product-carousel'

export default async function HomePage() {
  const foodProducts = (await getProductsByCategory('food')).slice(0, 8)
  const accessoryProducts = (await getProductsByCategory('accessories')).slice(0, 8)

  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <GiftBuilderCTA />
      <ProductCarousel
        title="Fresh Food"
        subtitle="Authentic Indian & Pakistani cuisine"
        products={foodProducts}
      />
      <ProductCarousel
        title="Accessories"
        subtitle="Premium perfumes, honey & more"
        products={accessoryProducts}
      />
    </>
  )
}
