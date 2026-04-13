'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { GiftItem } from '@/lib/data/types'
import { GiftSelection } from '@/components/gift-builder/gift-selection'
import { GiftSummary } from '@/components/gift-builder/gift-summary'
import { formatPrice } from '@/lib/utils/cart'
import { useCart } from '@/components/cart/cart-provider'

const MIN_ITEMS = 3
const MAX_ITEMS = 7

export default function GiftBuilderPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const editId = searchParams.get('edit')
  const { giftBags, addGiftBag, updateGiftBag } = useCart()
  
  const [selectedItems, setSelectedItems] = useState<GiftItem[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Load existing gift bag if editing
  useEffect(() => {
    if (editId && !isInitialized) {
      const existingBag = giftBags.find((bag) => bag.id === editId)
      if (existingBag) {
        setSelectedItems(existingBag.items)
      }
      setIsInitialized(true)
    } else if (!editId) {
      setIsInitialized(true)
    }
  }, [editId, giftBags, isInitialized])
  const total = useMemo(
  () =>
    selectedItems.reduce(
      (sum, item) => sum + parseFloat(item.price as any),
      0
    ),
  [selectedItems]
)
  const handleToggleItem = (item: GiftItem) => {
    setSelectedItems((current) => {
      const isSelected = current.some((s) => s.id === item.id)
      if (isSelected) {
        return current.filter((s) => s.id !== item.id)
      }
      if (current.length >= MAX_ITEMS) {
        return current
      }
      return [...current, item]
    })
  }

  const handleRemoveItem = (item: GiftItem) => {
    setSelectedItems((current) => current.filter((s) => s.id !== item.id))
  }

  const handleAddToCart = () => {
    if (editId) {
      updateGiftBag(editId, selectedItems, total)
    } else {
      addGiftBag(selectedItems, total)
    }
    router.push('/cart')
  }

  const handleCheckout = () => {
    const itemsList = selectedItems
      .map((item) => `- ${item.name}: ${formatPrice(item.price)}`)
      .join('\n')

    const message = encodeURIComponent(
      `Hello! I'd like to order a custom gift bag:\n\n${itemsList}\n\nTotal: ${formatPrice(total)}\n\nPlease confirm availability and delivery details.`
    )

    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '971541892725'
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/gifts" className="hover:text-foreground transition-colors">
          Gifts
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">
          {editId ? 'Edit Gift Bag' : 'Build Your Gift Bag'}
        </span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">
          {editId ? 'Edit Your Gift Bag' : 'Build Your Gift Bag'}
        </h1>
        <p className="mt-2 text-muted-foreground">
          Select {MIN_ITEMS}-{MAX_ITEMS} items to create a personalized gift bag. 
          Mix and match from our curated collection.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Selection */}
        <div className="lg:col-span-2">
          <GiftSelection
            selectedItems={selectedItems}
            onToggleItem={handleToggleItem}
            maxItems={MAX_ITEMS}
          />
        </div>

        {/* Summary */}
        <div>
          <GiftSummary
            selectedItems={selectedItems}
            onRemoveItem={handleRemoveItem}
            minItems={MIN_ITEMS}
            maxItems={MAX_ITEMS}
            total={total}
            onCheckout={handleCheckout}
            onAddToCart={handleAddToCart}
            isEditing={!!editId}
          />
        </div>
      </div>
    </div>
  )
}
