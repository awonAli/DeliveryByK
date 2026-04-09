'use client'

import { GiftItem } from '@/lib/data/types'
import { giftItemCategories, getGiftItemsByCategory } from '@/lib/data/gift-items'
import { GiftItemCard } from './gift-item-card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface GiftSelectionProps {
  selectedItems: GiftItem[]
  onToggleItem: (item: GiftItem) => void
  maxItems: number
}

export function GiftSelection({
  selectedItems,
  onToggleItem,
  maxItems,
}: GiftSelectionProps) {
  const isAtMax = selectedItems.length >= maxItems

  return (
    <Tabs defaultValue={giftItemCategories[0].id} className="w-full">
      <TabsList className="w-full justify-start overflow-x-auto flex-nowrap">
        {giftItemCategories.map((category) => (
          <TabsTrigger
            key={category.id}
            value={category.id}
            className="flex-shrink-0"
          >
            {category.name}
          </TabsTrigger>
        ))}
      </TabsList>

      {giftItemCategories.map((category) => {
        const items = getGiftItemsByCategory(category.id)
        return (
          <TabsContent key={category.id} value={category.id} className="mt-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {items.map((item) => {
                const isSelected = selectedItems.some((s) => s.id === item.id)
                return (
                  <GiftItemCard
                    key={item.id}
                    item={item}
                    isSelected={isSelected}
                    onToggle={() => onToggleItem(item)}
                    disabled={isAtMax && !isSelected}
                  />
                )
              })}
            </div>
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
