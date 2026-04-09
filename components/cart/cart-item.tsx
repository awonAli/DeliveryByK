'use client'

import Link from 'next/link'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { CartItem as CartItemType } from '@/lib/data/types'
import { formatPrice } from '@/lib/utils/cart'
import { Button } from '@/components/ui/button'
import { useCart } from './cart-provider'

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()

  return (
    <div className="flex gap-4 p-4 rounded-lg border bg-card">
      {/* Image */}
      <Link
        href={`/product/${item.product.id}`}
        className="w-24 h-24 sm:w-32 sm:h-32 bg-muted rounded-lg flex-shrink-0"
      />

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-4">
          <div>
            <Link
              href={`/product/${item.product.id}`}
              className="font-medium hover:underline line-clamp-2"
            >
              {item.product.name}
            </Link>
            {item.selectedSize && (
              <p className="text-sm text-muted-foreground mt-1">
                Size: {item.selectedSize}
              </p>
            )}
            {item.product.brand && (
              <p className="text-sm text-muted-foreground">
                {item.product.brand}
              </p>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => removeItem(item.product.id)}
            aria-label="Remove item"
            className="text-muted-foreground hover:text-destructive flex-shrink-0"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-end justify-between mt-4">
          {/* Quantity Controls */}
          <div className="flex items-center border rounded-lg">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-10 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-semibold">
              {formatPrice(item.product.price * item.quantity)}
            </p>
            {item.quantity > 1 && (
              <p className="text-sm text-muted-foreground">
                {formatPrice(item.product.price)} each
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
