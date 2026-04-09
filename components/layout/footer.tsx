import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

const footerLinks = {
  shop: [
    { label: 'Food', href: '/food' },
    { label: 'Gifts', href: '/gifts' },
    { label: 'Accessories', href: '/accessories' },
    { label: 'Build Gift Bag', href: '/gifts/build' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'About', href: '/about' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Delivery Info', href: '/delivery' },
  ],
}

export function Footer() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '971000000000'

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-xl font-bold tracking-tight">DELIVERBYK</span>
            </Link>
            <p className="mt-4 text-muted-foreground max-w-md">
              Premium delivery service in UAE. Fresh Indian and Pakistani cuisine, 
              curated gifts, and lifestyle accessories delivered to your doorstep.
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Deliverbyk. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>UAE Delivery Only</span>
              <span>|</span>
              <span>All prices in AED</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
