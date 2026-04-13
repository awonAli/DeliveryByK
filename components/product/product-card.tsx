'use client'

import Link from 'next/link'
import { Star, ShoppingBag } from 'lucide-react'
import { Product } from '@/lib/data/types'
import { formatPrice } from '@/lib/utils/cart'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCart } from '@/components/cart/cart-provider'
import { ProductGallery } from '@/components/product/product-gallery'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border bg-card hover:shadow-md transition-shadow">
      {/* Image */}
      
      <Link href={`/product/${product.id}`} className="relative aspect-square bg-muted">
        {discount > 0 && (
          <Badge className="absolute top-2 left-2 z-10">-{discount}%</Badge>
        )}
       
          <img src={product.images[0]} alt={product.name} />
     
        {product.tags.includes('bestseller') && (
          <Badge variant="secondary" className="absolute top-2 right-2 z-10">
            Bestseller
          </Badge>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <Link href={`/product/${product.id}`} className="flex-1">
          {product.brand && (
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {product.brand}
            </p>
          )}
          <h3 className="font-medium mt-1 line-clamp-2 group-hover:underline">
            {product.name}
          </h3>

          {product.rating && (
            <div className="flex items-center gap-1 mt-2">
              <Star className="h-4 w-4 fill-foreground text-foreground" />
              <span className="text-sm font-medium">{product.rating}</span>
              {product.reviewCount && (
                <span className="text-sm text-muted-foreground">
                  ({product.reviewCount})
                </span>
              )}
            </div>
          )}
        </Link>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <Button
            size="icon-sm"
            variant="outline"
            onClick={() => addItem(product)}
            aria-label={`Add ${product.name} to bag`}
          >
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
