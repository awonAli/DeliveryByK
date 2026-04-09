'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { formatPrice } from '@/lib/utils/cart'
import { Product } from '@/lib/data/types'

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [results, setResults] = useState<Product[]>([])

  // Fetch products once when dialog opens
  useEffect(() => {
    if (open && products.length === 0) {
      fetch('/api/products')
        .then((res) => res.json())
        .then((data) => setProducts(data))
        .catch(console.error)
    }
  }, [open, products.length])

  // Filter products based on query
  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    const lowerQuery = query.toLowerCase()
    const filtered = products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(lowerQuery) ||
          product.description.toLowerCase().includes(lowerQuery) ||
          product.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
      )
      .slice(0, 6)
    setResults(filtered)
  }, [query, products])

  const handleClose = () => {
    setQuery('')
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Search Products</DialogTitle>
          <DialogDescription className="sr-only">
            Search for products by name, description, or tags
          </DialogDescription>
        </DialogHeader>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search for products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
            autoFocus
          />
        </div>

        {results.length > 0 && (
          <div className="mt-4 space-y-2">
            {results.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                onClick={handleClose}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="w-12 h-12 bg-muted rounded flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{product.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

        {query && results.length === 0 && (
          <p className="text-center py-8 text-muted-foreground">
            No products found for &quot;{query}&quot;
          </p>
        )}
      </DialogContent>
    </Dialog>
  )
}
