'use client'

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react'
import { Product, CartItem, GiftItem, CartGiftBag } from '@/lib/data/types'
import {
  saveCartToStorage,
  loadCartFromStorage,
  clearCartStorage,
  calculateCartTotal,
  calculateCartItemCount,
} from '@/lib/utils/cart'

interface CartContextType {
  items: CartItem[]
  giftBags: CartGiftBag[]
  addItem: (product: Product, quantity?: number, selectedSize?: string) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  addGiftBag: (items: GiftItem[], total: number) => string
  updateGiftBag: (id: string, items: GiftItem[], total: number) => void
  removeGiftBag: (id: string) => void
  clearCart: () => void
  total: number
  itemCount: number
  isCartOpen: boolean
  setIsCartOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const GIFT_BAGS_KEY = 'deliverbyk-gift-bags'

function saveGiftBagsToStorage(bags: CartGiftBag[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(GIFT_BAGS_KEY, JSON.stringify(bags))
  }
}

function loadGiftBagsFromStorage(): CartGiftBag[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(GIFT_BAGS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [giftBags, setGiftBags] = useState<CartGiftBag[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    const storedItems = loadCartFromStorage()
    const storedGiftBags = loadGiftBagsFromStorage()
    setItems(storedItems)
    setGiftBags(storedGiftBags)
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (isHydrated) {
      saveCartToStorage(items)
      saveGiftBagsToStorage(giftBags)
    }
  }, [items, giftBags, isHydrated])

  const addItem = useCallback((product: Product, quantity = 1, selectedSize?: string) => {
    setItems((currentItems) => {
      const existingItemIndex = currentItems.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === selectedSize
      )

      if (existingItemIndex > -1) {
        const newItems = [...currentItems]
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: newItems[existingItemIndex].quantity + quantity,
        }
        return newItems
      }

      return [...currentItems, { product, quantity, selectedSize }]
    })
    setIsCartOpen(true)
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.product.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(productId)
      return
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    )
  }, [removeItem])

  const addGiftBag = useCallback((giftItems: GiftItem[], bagTotal: number): string => {
    const id = `gift-${Date.now()}`
    const newBag: CartGiftBag = {
      id,
      items: giftItems,
      total: bagTotal,
      quantity: 1,
    }
    setGiftBags((current) => [...current, newBag])
    setIsCartOpen(true)
    return id
  }, [])

  const updateGiftBag = useCallback((id: string, giftItems: GiftItem[], bagTotal: number) => {
    setGiftBags((current) =>
      current.map((bag) =>
        bag.id === id ? { ...bag, items: giftItems, total: bagTotal } : bag
      )
    )
  }, [])

  const removeGiftBag = useCallback((id: string) => {
    setGiftBags((current) => current.filter((bag) => bag.id !== id))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
    setGiftBags([])
    clearCartStorage()
    if (typeof window !== 'undefined') {
      localStorage.removeItem(GIFT_BAGS_KEY)
    }
  }, [])

  const total = calculateCartTotal(items) + giftBags.reduce((sum, bag) => sum + bag.total * bag.quantity, 0)
  const itemCount = calculateCartItemCount(items) + giftBags.reduce((sum, bag) => sum + bag.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        giftBags,
        addItem,
        removeItem,
        updateQuantity,
        addGiftBag,
        updateGiftBag,
        removeGiftBag,
        clearCart,
        total,
        itemCount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
