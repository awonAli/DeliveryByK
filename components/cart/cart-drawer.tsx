'use client'

import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag, MessageCircle, Gift, Edit } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { useCart } from './cart-provider'
import { formatPrice, getWhatsAppUrl } from '@/lib/utils/cart'
import { ScrollArea } from '@/components/ui/scroll-area'

interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const { items, giftBags, removeItem, updateQuantity, removeGiftBag, total, itemCount } = useCart()

  const hasItems = items.length > 0 || giftBags.length > 0

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-md p-0">
        <SheetHeader className="p-4 border-b">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            My Bag ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review and manage items in your shopping bag
          </SheetDescription>
        </SheetHeader>

        {!hasItems ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
            <p className="text-lg font-medium mb-2">Your bag is empty</p>
            <p className="text-muted-foreground text-center mb-6">
              Explore our products and add items to your bag
            </p>
            <Button onClick={() => onOpenChange(false)} asChild>
              <Link href="/food">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4">
                {/* Gift Bags */}
                {giftBags.map((bag) => (
                  <div
                    key={bag.id}
                    className="flex gap-4 pb-4 border-b"
                  >
                    <div className="w-20 h-20 bg-secondary rounded flex-shrink-0 flex items-center justify-center">
                      <Gift className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium">Custom Gift Bag</h4>
                      <p className="text-sm text-muted-foreground">
                        {bag.items.length} items
                      </p>
                      <p className="font-semibold mt-1">
                        {formatPrice(bag.total)}
                      </p>

                      <div className="flex items-center justify-between mt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="text-muted-foreground hover:text-foreground gap-1 px-2"
                          onClick={() => onOpenChange(false)}
                        >
                          <Link href={`/gifts/build?edit=${bag.id}`}>
                            <Edit className="h-3 w-3" />
                            Edit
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
                  </div>
                ))}

                {/* Regular Items */}
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize || ''}`}
                    className="flex gap-4 pb-4 border-b last:border-0"
                  >
                    <div className="w-20 h-20 bg-muted rounded flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{item.product.name}</h4>
                      {item.selectedSize && (
                        <p className="text-sm text-muted-foreground">
                          Size: {item.selectedSize}
                        </p>
                      )}
                      <p className="font-semibold mt-1">
                        {formatPrice(item.product.price)}
                      </p>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border rounded">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => removeItem(item.product.id)}
                          aria-label="Remove item"
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <SheetFooter className="border-t p-4 flex-col gap-4">
              <div className="w-full flex justify-between items-center">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-xl font-semibold">{formatPrice(total)}</span>
              </div>

              <div className="w-full grid gap-2">
                <Button asChild className="w-full" size="lg">
                  <Link href="/cart" onClick={() => onOpenChange(false)}>
                    View Bag
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full gap-2"
                >
                  <a
                    href={getWhatsAppUrl(items, total)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Checkout via WhatsApp
                  </a>
                </Button>
              </div>

              <Button
                variant="link"
                className="w-full"
                onClick={() => onOpenChange(false)}
              >
                Continue Shopping
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
