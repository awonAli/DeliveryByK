'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import type { Category } from '@/lib/data/types'

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/categories')
        const data = await res.json()
        setCategories(data)
      } catch (err) {
        console.error('Failed to load categories', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-full sm:max-w-sm p-0">
        <SheetHeader className="border-b p-4">
          <SheetTitle className="text-left">Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Navigate to different sections of the store
          </SheetDescription>
        </SheetHeader>

        <nav className="flex flex-col">
          {loading ? (
            <div className="p-4 text-sm text-muted-foreground">
              Loading...
            </div>
          ) : (
            categories.map((category) => (
              <div key={category.id} className="border-b">
                <Link
                  href={`/${category.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-4 hover:bg-accent transition-colors"
                >
                  <div>
                    <span className="font-medium">{category.name}</span>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {category.description?.slice(0, 50)}...
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </Link>

                {category.subcategories && (
                  <div className="bg-accent/50 px-4 pb-3">
                    <div className="flex flex-wrap gap-2">
                      {category.subcategories.map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/${category.slug}?subcategory=${sub.slug}`}
                          onClick={onClose}
                          className="text-sm px-3 py-1.5 rounded-full border bg-background hover:bg-accent transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}

          <div className="p-4 space-y-3">
            <Link href="/gifts/build" onClick={onClose} className="block w-full">
              <Button className="w-full" size="lg">
                Build Your Gift Bag
              </Button>
            </Link>

            <div className="pt-4 border-t space-y-2">
              <Link
                href="/about"
                onClick={onClose}
                className="block py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                onClick={onClose}
                className="block py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}