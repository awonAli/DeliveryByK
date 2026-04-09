import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Gift, ArrowRight } from 'lucide-react'

export function GiftBuilderCTA() {
  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-foreground text-background mb-6">
            <Gift className="h-8 w-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">
            Build Your Perfect Gift Bag
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Choose 5-7 items from our curated collection to create a personalized 
            gift bag. Perfect for any occasion.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/gifts/build">
                Start Building
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/gifts">View Ready Gift Sets</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
