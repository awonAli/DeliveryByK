import { CartItem } from '@/lib/data/types'

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-AE', {
    style: 'currency',
    currency: 'AED',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price)
}

export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0)
}

export function calculateCartItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0)
}

export function buildWhatsAppMessage(items: CartItem[], total: number): string {
  const itemsList = items
    .map(
      (item) =>
        `- ${item.product.name} x${item.quantity} @ ${formatPrice(item.product.price)} = ${formatPrice(item.product.price * item.quantity)}`
    )
    .join('\n')

  const message = `Hello! I'd like to place an order:

${itemsList}

---
Total: ${formatPrice(total)}

Please confirm availability and delivery details.`

  return encodeURIComponent(message)
}

export function getWhatsAppUrl(items: CartItem[], total: number): string {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '971541892725'
  const message = buildWhatsAppMessage(items, total)
  return `https://wa.me/${phoneNumber}?text=${message}`
}

const CART_STORAGE_KEY = 'deliverbyk_cart'

export function saveCartToStorage(items: CartItem[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }
}

export function loadCartFromStorage(): CartItem[] {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch {
        return []
      }
    }
  }
  return []
}

export function clearCartStorage(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(CART_STORAGE_KEY)
  }
}
