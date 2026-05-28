'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Home, Trophy, BarChart2, User, ShoppingBag, QrCode } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems: { href: string; icon: typeof Home; label: string; isCenter?: boolean }[] = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/tournaments', icon: Trophy, label: 'Compete' },
  { href: '/qr', icon: QrCode, label: 'QR', isCenter: true },
  { href: '/marketplace', icon: ShoppingBag, label: 'Market' },
  { href: '/profile', icon: User, label: 'Profile' },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-[var(--glass-border)] pb-safe">
      <div className="flex items-center justify-around px-2 pt-2 pb-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
          
          // Special center QR button
          if (item.isCenter) {
            return (
              <Link key={item.href} href={item.href} className="flex-1">
                <motion.div
                  className="flex flex-col items-center gap-1 -mt-4"
                  whileTap={{ scale: 0.9 }}
                >
                  <div
                    className={cn(
                      'relative flex items-center justify-center w-14 h-14 rounded-2xl transition-all duration-200 glow-blue',
                      isActive
                        ? 'bg-[var(--blue)] text-[#050505]'
                        : 'bg-[var(--blue)] text-[#050505]'
                    )}
                  >
                    <item.icon size={24} strokeWidth={2} />
                  </div>
                  <span
                    className={cn(
                      'text-[10px] font-medium transition-colors',
                      isActive ? 'text-[var(--blue)]' : 'text-muted-foreground'
                    )}
                  >
                    {item.label}
                  </span>
                </motion.div>
              </Link>
            )
          }
          
          return (
            <Link key={item.href} href={item.href} className="flex-1">
              <motion.div
                className="flex flex-col items-center gap-1 py-1"
                whileTap={{ scale: 0.9 }}
              >
                <div
                  className={cn(
                    'relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-200',
                    isActive
                      ? 'bg-[var(--blue-dim)] text-[var(--blue)]'
                      : 'text-muted-foreground'
                  )}
                >
                  <item.icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--blue)]"
                      style={{ boxShadow: '0 0 6px var(--blue)' }}
                    />
                  )}
                </div>
                <span
                  className={cn(
                    'text-[10px] font-medium transition-colors',
                    isActive ? 'text-[var(--blue)]' : 'text-muted-foreground'
                  )}
                >
                  {item.label}
                </span>
              </motion.div>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
