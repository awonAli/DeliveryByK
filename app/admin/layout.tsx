'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Gift,
  Settings,
  Menu,
  Store,
  LogOut,
} from 'lucide-react'
import { useState, useEffect, Suspense } from 'react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: FolderTree },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/gift-items', label: 'Gift Items', icon: Gift },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

function NavLink({ item, pathname }: { item: typeof navItems[0], pathname: string | null }) {
  const isActive = pathname ? (
    pathname === item.href || 
    (item.href !== '/admin' && pathname.startsWith(item.href))
  ) : false
  
  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
        isActive
          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
      )}
    >
      <item.icon className="h-5 w-5" />
      {item.label}
    </Link>
  )
}

function SidebarContent({ pathname }: { pathname: string | null }) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <Link href="/admin" className="flex items-center gap-2 font-semibold">
          <Store className="h-6 w-6 text-primary" />
          <span className="text-lg">Hadiya Admin</span>
        </Link>
      </div>
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} />
          ))}
        </nav>
      </ScrollArea>
      <div className="border-t border-sidebar-border p-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Back to Store
        </Link>
      </div>
    </div>
  )
}

function Sidebar({ className }: { className?: string }) {
  const [pathname, setPathname] = useState<string | null>(null)
  
  // Use usePathname in a separate effect to avoid SSR issues
  const currentPathname = usePathname()
  
  useEffect(() => {
    setPathname(currentPathname)
  }, [currentPathname])

  return (
    <div className={cn('h-full', className)}>
      <SidebarContent pathname={pathname} />
    </div>
  )
}

function MobileHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background px-4 lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <Sidebar />
        </SheetContent>
      </Sheet>
      <div className="flex items-center gap-2">
        <Store className="h-6 w-6 text-primary" />
        <span className="font-semibold">Hadiya Admin</span>
      </div>
    </header>
  )
}

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 flex-shrink-0 border-r lg:block">
        <Sidebar className="fixed inset-y-0 w-64" />
      </aside>
      
      {/* Main Content */}
      <div className="flex-1">
        <MobileHeader />
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen bg-background">
        <aside className="hidden w-64 flex-shrink-0 border-r lg:block">
          <div className="fixed inset-y-0 w-64 bg-sidebar" />
        </aside>
        <div className="flex-1 p-4 lg:p-6">{children}</div>
      </div>
    }>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  )
}
