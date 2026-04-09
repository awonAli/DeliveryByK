import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative bg-foreground text-background">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
            Premium Delivery Across UAE
          </h1>
          <p className="mt-6 text-lg md:text-xl text-background/80 max-w-lg">
            Fresh Indian and Pakistani cuisine, curated gifts, and lifestyle 
            essentials delivered straight to your doorstep.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-background text-foreground hover:bg-background/90"
            >
              <Link href="/food">
                Explore Food
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-background text-background hover:bg-background/10"
            >
              <Link href="/gifts/build">Build a Gift Bag</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Value Props */}
      <div className="border-t border-background/20">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="font-semibold">Same Day Delivery</p>
              <p className="text-sm text-background/70">In Dubai</p>
            </div>
            <div>
              <p className="font-semibold">100% Fresh</p>
              <p className="text-sm text-background/70">Quality Guaranteed</p>
            </div>
            <div>
              <p className="font-semibold">Custom Gifts</p>
              <p className="text-sm text-background/70">Build Your Own Bag</p>
            </div>
            <div>
              <p className="font-semibold">Easy Checkout</p>
              <p className="text-sm text-background/70">Via WhatsApp</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
