'use client'

import { useState } from 'react'
import { Star, Minus, Plus, ShoppingBag, Check } from 'lucide-react'
import { Product } from '@/lib/data/types'
import { formatPrice } from '@/lib/utils/cart'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCart } from '@/components/cart/cart-provider'

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0])

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize)
    setQuantity(1)
  }

  return (
    <div className="space-y-6">
      {/* Brand & Title */}
      <div>
        {product.brand && (
          <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">
            {product.brand}
          </p>
        )}
        <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>
      </div>

      {/* Rating */}
      {product.rating && (
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="h-5 w-5 fill-foreground text-foreground" />
            <span className="font-medium">{product.rating}</span>
          </div>
          {product.reviewCount && (
            <span className="text-muted-foreground">
              ({product.reviewCount} reviews)
            </span>
          )}
        </div>
      )}

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <>
            <span className="text-xl text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
            <Badge>-{discount}%</Badge>
          </>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {product.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-1 rounded-full bg-secondary capitalize"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Sizes */}
      {product.sizes && product.sizes.length > 0 && (
        <div>
          <h3 className="font-medium mb-3">Size</h3>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  selectedSize === size
                    ? 'bg-foreground text-background border-foreground'
                    : 'hover:border-foreground'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity & Add to Cart */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center border rounded-lg">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-12 text-center font-medium">{quantity}</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setQuantity(quantity + 1)}
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <Button
          size="lg"
          className="flex-1"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <ShoppingBag className="h-5 w-5 mr-2" />
          {product.inStock ? 'Add to Bag' : 'Out of Stock'}
        </Button>
      </div>

      {/* Stock Status */}
      <div className="flex items-center gap-2 text-sm">
        {product.inStock ? (
          <>
            <Check className="h-4 w-4 text-green-600" />
            <span>In Stock - Ready to ship</span>
          </>
        ) : (
          <span className="text-muted-foreground">Currently unavailable</span>
        )}
      </div>

      {/* Description */}
      <div className="pt-6 border-t">
        <h3 className="font-medium mb-3">Description</h3>
        <p className="text-muted-foreground leading-relaxed">
          {product.description}
        </p>
      </div>
    </div>
  )
}
