'use client'

import { Check, Plus } from 'lucide-react'
import { GiftItem } from '@/lib/data/types'
import { formatPrice } from '@/lib/utils/cart'

interface GiftItemCardProps {
  item: GiftItem
  isSelected: boolean
  onToggle: () => void
  disabled?: boolean
}

export function GiftItemCard({ item, isSelected, onToggle, disabled }: GiftItemCardProps) {
  return (
    <button
      onClick={onToggle}
      disabled={disabled && !isSelected}
      className={`relative flex flex-col rounded-lg border p-4 text-left transition-all ${
        isSelected
          ? 'border-foreground bg-secondary ring-2 ring-foreground'
          : disabled
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:border-foreground/50 hover:shadow-sm'
      }`}
    >
      {/* Selection Indicator */}
      <div
        className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
          isSelected ? 'bg-foreground text-background' : 'border-2'
        }`}
      >
        {isSelected ? (
          <Check className="h-4 w-4" />
        ) : (
          <Plus className="h-4 w-4" />
        )}
      </div>

      {/* Image */}
      <div className="aspect-square bg-muted rounded-lg mb-3" />

      {/* Details */}
      <h3 className="font-medium text-sm line-clamp-2">{item.name}</h3>
      <p className="text-sm font-semibold mt-2">{formatPrice(item.price)}</p>
    </button>
  )
}
