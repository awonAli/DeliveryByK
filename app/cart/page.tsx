'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingBag, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/components/cart/cart-provider'
import { CartItem } from '@/components/cart/cart-item'
import { GiftBagItem } from '@/components/cart/gift-bag-item'
import { CartSummary } from '@/components/cart/cart-summary'
import { ProductCarousel } from '@/components/product/product-carousel'
import { Product } from '@/lib/data/types'

export default function CartPage() {
  const { items, giftBags, clearCart } = useCart()
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])

  useEffect(() => {
    fetch('/api/products?featured=true')
      .then((res) => res.json())
      .then((data) => setFeaturedProducts(data))
      .catch(console.error)
  }, [])

  const hasItems = items.length > 0 || giftBags.length > 0

  if (!hasItems) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Your bag is empty</h1>
          <p className="text-muted-foreground mb-8">
            Looks like you haven&apos;t added anything to your bag yet.
            Browse our products and find something you love.
          </p>
          <Button asChild size="lg">
            <Link href="/food">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Continue Shopping
            </Link>
          </Button>
        </div>

        {/* Recommendations */}
        {featuredProducts.length > 0 && (
          <div className="mt-16">
            <ProductCarousel
              title="Popular Products"
              subtitle="Check out our top picks"
              products={featuredProducts}
            />
          </div>
        )}
      </div>
    )
  }

  const totalItemCount = items.length + giftBags.length

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">My Bag</h1>
          <p className="text-muted-foreground mt-1">
            {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'}
          </p>
        </div>
        <Button variant="ghost" onClick={clearCart} className="text-muted-foreground">
          Clear All
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {/* Gift Bags */}
          {giftBags.length > 0 && (
            <div className="space-y-4">
              {giftBags.map((bag) => (
                <GiftBagItem key={bag.id} bag={bag} />
              ))}
            </div>
          )}

          {/* Regular Products */}
          {items.length > 0 && (
            <div className="space-y-4">
              {giftBags.length > 0 && (
                <h2 className="text-lg font-semibold pt-4">Other Items</h2>
              )}
              {items.map((item) => (
                <CartItem
                  key={`${item.product.id}-${item.selectedSize || ''}`}
                  item={item}
                />
              ))}
            </div>
          )}

          <div className="pt-4">
            <Button asChild variant="outline">
              <Link href="/food">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continue Shopping
              </Link>
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <CartSummary />
        </div>
      </div>

      {/* Recommendations */}
      {featuredProducts.length > 0 && (
        <div className="mt-16">
          <ProductCarousel
            title="You Might Also Like"
            subtitle="Complete your order with these"
            products={featuredProducts}
          />
        </div>
      )}
    </div>
  )
}
