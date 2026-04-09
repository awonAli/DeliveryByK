'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Filter, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Subcategory } from '@/lib/data/types'
import { useState } from 'react'

interface ProductFiltersProps {
  subcategories?: Subcategory[]
  categorySlug: string
}

const priceRanges = [
  { label: 'Under 50 AED', value: '0-50' },
  { label: '50 - 100 AED', value: '50-100' },
  { label: '100 - 200 AED', value: '100-200' },
  { label: 'Above 200 AED', value: '200-999999' },
]

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Best Rating', value: 'rating' },
]

export function ProductFilters({ subcategories, categorySlug }: ProductFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isOpen, setIsOpen] = useState(false)

  const currentSubcategory = searchParams.get('subcategory')
  const currentPrice = searchParams.get('price')
  const currentSort = searchParams.get('sort')

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/${categorySlug}?${params.toString()}`)
    setIsOpen(false)
  }

  const clearFilters = () => {
    router.push(`/${categorySlug}`)
    setIsOpen(false)
  }

  const hasActiveFilters = currentSubcategory || currentPrice

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Subcategories */}
      {subcategories && subcategories.length > 0 && (
        <div>
          <h4 className="font-medium mb-3">Category</h4>
          <div className="space-y-2">
            {subcategories.map((sub) => (
              <button
                key={sub.id}
                onClick={() =>
                  updateFilter(
                    'subcategory',
                    currentSubcategory === sub.slug ? null : sub.slug
                  )
                }
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  currentSubcategory === sub.slug
                    ? 'bg-foreground text-background'
                    : 'hover:bg-accent'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div>
        <h4 className="font-medium mb-3">Price Range</h4>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <button
              key={range.value}
              onClick={() =>
                updateFilter('price', currentPrice === range.value ? null : range.value)
              }
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                currentPrice === range.value
                  ? 'bg-foreground text-background'
                  : 'hover:bg-accent'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button variant="outline" onClick={clearFilters} className="w-full">
          Clear All Filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-2">
        {/* Mobile Filter Button */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="lg:hidden">
              <Filter className="h-4 w-4 mr-2" />
              Filters
              {hasActiveFilters && (
                <span className="ml-1 h-5 w-5 rounded-full bg-foreground text-background text-xs flex items-center justify-center">
                  {(currentSubcategory ? 1 : 0) + (currentPrice ? 1 : 0)}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription className="sr-only">
                Filter products by category and price range
              </SheetDescription>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>

        {/* Active Filters Pills */}
        <div className="hidden lg:flex items-center gap-2">
          {currentSubcategory && (
            <button
              onClick={() => updateFilter('subcategory', null)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-sm"
            >
              {subcategories?.find((s) => s.slug === currentSubcategory)?.name}
              <X className="h-3 w-3" />
            </button>
          )}
          {currentPrice && (
            <button
              onClick={() => updateFilter('price', null)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-sm"
            >
              {priceRanges.find((r) => r.value === currentPrice)?.label}
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Sort Dropdown */}
      <div className="flex items-center gap-2">
        <label htmlFor="sort" className="text-sm text-muted-foreground hidden sm:block">
          Sort by:
        </label>
        <select
          id="sort"
          value={currentSort || 'newest'}
          onChange={(e) => updateFilter('sort', e.target.value)}
          className="h-9 rounded-md border bg-background px-3 text-sm"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export function ProductFiltersSidebar({ subcategories, categorySlug }: ProductFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentSubcategory = searchParams.get('subcategory')
  const currentPrice = searchParams.get('price')

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/${categorySlug}?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push(`/${categorySlug}`)
  }

  const hasActiveFilters = currentSubcategory || currentPrice

  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-32 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Filters</h3>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Subcategories */}
        {subcategories && subcategories.length > 0 && (
          <div>
            <h4 className="font-medium mb-3">Category</h4>
            <div className="space-y-2">
              {subcategories.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() =>
                    updateFilter(
                      'subcategory',
                      currentSubcategory === sub.slug ? null : sub.slug
                    )
                  }
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    currentSubcategory === sub.slug
                      ? 'bg-foreground text-background'
                      : 'hover:bg-accent'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price Range */}
        <div>
          <h4 className="font-medium mb-3">Price Range</h4>
          <div className="space-y-2">
            {priceRanges.map((range) => (
              <button
                key={range.value}
                onClick={() =>
                  updateFilter('price', currentPrice === range.value ? null : range.value)
                }
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  currentPrice === range.value
                    ? 'bg-foreground text-background'
                    : 'hover:bg-accent'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
