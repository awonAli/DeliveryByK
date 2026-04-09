'use client'

import { X, Gift, MessageCircle, ShoppingBag } from 'lucide-react'
import { GiftItem } from '@/lib/data/types'
import { formatPrice } from '@/lib/utils/cart'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

interface GiftSummaryProps {
  selectedItems: GiftItem[]
  onRemoveItem: (item: GiftItem) => void
  minItems: number
  maxItems: number
  total: number
  onCheckout: () => void
  onAddToCart?: () => void
  isEditing?: boolean
}

export function GiftSummary({
  selectedItems,
  onRemoveItem,
  minItems,
  maxItems,
  total,
  onCheckout,
  onAddToCart,
  isEditing = false,
}: GiftSummaryProps) {
  const isComplete = selectedItems.length >= minItems
  const progress = (selectedItems.length / maxItems) * 100

  return (
    <div className="rounded-lg border bg-card p-6 space-y-6 sticky top-32">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-full bg-foreground text-background">
          <Gift className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-semibold">
            {isEditing ? 'Editing Gift Bag' : 'Your Gift Bag'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {selectedItems.length} of {minItems}-{maxItems} items
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <Progress value={progress} className="h-2" />
        <p className="text-sm text-muted-foreground">
          {selectedItems.length < minItems
            ? `Add ${minItems - selectedItems.length} more item${minItems - selectedItems.length > 1 ? 's' : ''} to complete`
            : selectedItems.length < maxItems
              ? `You can add ${maxItems - selectedItems.length} more item${maxItems - selectedItems.length > 1 ? 's' : ''}`
              : 'Maximum items selected'}
        </p>
      </div>

      {/* Selected Items */}
      {selectedItems.length > 0 && (
        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {selectedItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-2 rounded bg-secondary"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 bg-muted rounded flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatPrice(item.price)}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onRemoveItem(item)}
                aria-label={`Remove ${item.name}`}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Total */}
      <div className="pt-4 border-t">
        <div className="flex justify-between items-baseline">
          <span className="text-muted-foreground">Total</span>
          <span className="text-2xl font-bold">{formatPrice(total)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {onAddToCart && (
          <Button
            size="lg"
            variant="outline"
            className="w-full gap-2"
            disabled={!isComplete}
            onClick={onAddToCart}
          >
            <ShoppingBag className="h-5 w-5" />
            {isEditing ? 'Update Gift Bag' : 'Add to Bag'}
          </Button>
        )}
        
        <Button
          size="lg"
          className="w-full gap-2"
          disabled={!isComplete}
          onClick={onCheckout}
        >
          <MessageCircle className="h-5 w-5" />
          {isComplete ? 'Checkout via WhatsApp' : `Select ${minItems - selectedItems.length} more`}
        </Button>
      </div>

      {selectedItems.length === 0 && (
        <p className="text-sm text-muted-foreground text-center">
          Select items from the categories to build your perfect gift bag
        </p>
      )}
    </div>
  )
}
