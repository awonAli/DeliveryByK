'use client'

import Link from 'next/link'
import { Trash2, Gift, Edit, ChevronDown, ChevronUp } from 'lucide-react'
import { CartGiftBag } from '@/lib/data/types'
import { formatPrice } from '@/lib/utils/cart'
import { Button } from '@/components/ui/button'
import { useCart } from './cart-provider'
import { useState } from 'react'

interface GiftBagItemProps {
  bag: CartGiftBag
}

export function GiftBagItem({ bag }: GiftBagItemProps) {
  const { removeGiftBag } = useCart()
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="rounded-lg border bg-card overflow-hidden">
      {/* Header */}
      <div className="flex gap-4 p-4">
        {/* Icon */}
        <div className="w-24 h-24 sm:w-32 sm:h-32 bg-secondary rounded-lg flex-shrink-0 flex items-center justify-center">
          <Gift className="h-10 w-10 text-muted-foreground" />
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between gap-4">
            <div>
              <h3 className="font-medium">Custom Gift Bag</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {bag.items.length} items selected
              </p>
            </div>

            <div className="flex gap-1 flex-shrink-0">
              <Button
                variant="ghost"
                size="icon-sm"
                asChild
                className="text-muted-foreground hover:text-foreground"
              >
                <Link href={`/gifts/build?edit=${bag.id}`}>
                  <Edit className="h-4 w-4" />
                  <span className="sr-only">Edit gift bag</span>
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => removeGiftBag(bag.id)}
                aria-label="Remove gift bag"
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-end justify-between mt-4">
            {/* Expand/Collapse Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-muted-foreground gap-1 px-2"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  Hide items
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  View items
                </>
              )}
            </Button>

            {/* Price */}
            <p className="font-semibold text-right">
              {formatPrice(bag.total)}
            </p>
          </div>
        </div>
      </div>

      {/* Expanded Items List */}
      {isExpanded && (
        <div className="border-t bg-secondary/50 p-4">
          <p className="text-sm font-medium mb-3">Items in this bag:</p>
          <ul className="space-y-2">
            {bag.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 bg-muted rounded flex-shrink-0" />
                  <span className="truncate">{item.name}</span>
                </div>
                <span className="text-muted-foreground flex-shrink-0 ml-2">
                  {formatPrice(item.price)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex justify-end mt-3 pt-3 border-t border-border">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/gifts/build?edit=${bag.id}`}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Selection
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
