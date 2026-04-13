'use client'

import { useEffect, useState } from 'react'
import { GiftItem } from '@/lib/data/types'
import { GiftItemCard } from './gift-item-card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface GiftItemCategory {
  id: string
  name: string
}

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
  const [categories, setCategories] = useState<GiftItemCategory[]>([])
  const [itemsByCategory, setItemsByCategory] = useState<Record<string, GiftItem[]>>({})
  const [activeTab, setActiveTab] = useState<string>('')

  const isAtMax = selectedItems.length >= maxItems

  useEffect(() => {
    async function loadData() {
      // fetch categories
      const catRes = await fetch('/api/gift-items?type=categories')
      const categoriesData = await catRes.json()

      setCategories(categoriesData)

      if (categoriesData.length > 0) {
        setActiveTab(categoriesData[0].id)

        // fetch items per category
        const data: Record<string, GiftItem[]> = {}

        for (const cat of categoriesData) {
          const res = await fetch(`/api/gift-items?category=${cat.id}`)
          data[cat.id] = await res.json()
        }

        setItemsByCategory(data)
      }
    }

    loadData()
  }, [])

  if (categories.length === 0) {
    return <div>Loading...</div>
  }

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="w-full justify-start overflow-x-auto flex-nowrap">
        {categories.map((category) => (
          <TabsTrigger
            key={category.id}
            value={category.id}
            className="flex-shrink-0"
          >
            {category.name}
          </TabsTrigger>
        ))}
      </TabsList>

      {categories.map((category) => {
        const items = itemsByCategory[category.id] || []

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