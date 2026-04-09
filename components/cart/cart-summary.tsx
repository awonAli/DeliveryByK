'use client'

import { MessageCircle, Truck, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from './cart-provider'
import { formatPrice, getWhatsAppUrl } from '@/lib/utils/cart'

export function CartSummary() {
  const { items, total, itemCount } = useCart()

  const shipping = total >= 200 ? 0 : 25
  const grandTotal = total + shipping

  return (
    <div className="rounded-lg border bg-card p-6 space-y-6 sticky top-32">
      <h2 className="text-xl font-semibold">Order Summary</h2>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-muted-foreground">
            Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </span>
          <span>{formatPrice(total)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Shipping</span>
          <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
            {shipping === 0 ? 'FREE' : formatPrice(shipping)}
          </span>
        </div>

        {shipping > 0 && (
          <p className="text-sm text-muted-foreground">
            Add {formatPrice(200 - total)} more for free shipping
          </p>
        )}

        <div className="pt-3 border-t">
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>{formatPrice(grandTotal)}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Including all taxes
          </p>
        </div>
      </div>

      {/* Checkout Button */}
      <Button asChild size="lg" className="w-full gap-2">
        <a
          href={getWhatsAppUrl(items, grandTotal)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="h-5 w-5" />
          Checkout via WhatsApp
        </a>
      </Button>

      {/* Trust Badges */}
      <div className="space-y-3 pt-4 border-t">
        <div className="flex items-center gap-3 text-sm">
          <Truck className="h-5 w-5 text-muted-foreground" />
          <span>Same day delivery in Dubai</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <ShieldCheck className="h-5 w-5 text-muted-foreground" />
          <span>100% original products</span>
        </div>
      </div>
    </div>
  )
}
