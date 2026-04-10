import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getAllCategories } from '@/lib/db.categories.mysql'

export async function CategoryGrid() {
  const categories = await getAllCategories()

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Shop by Category
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of food, gifts, and lifestyle products
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/${category.slug}`}
              className="group relative overflow-hidden rounded-lg border bg-card hover:shadow-lg transition-all"
            >
              <div className="aspect-[4/3] bg-muted" />

              <div className="p-6">
                <h3 className="text-xl font-semibold group-hover:underline">
                  {category.name}
                </h3>

                <p className="mt-2 text-muted-foreground text-sm line-clamp-2">
                  {category.description}
                </p>

                {category.subcategories && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.subcategories.slice(0, 3).map((sub) => (
                      <span
                        key={sub.id}
                        className="text-xs px-2 py-1 rounded-full bg-secondary"
                      >
                        {sub.name}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex items-center text-sm font-medium">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}