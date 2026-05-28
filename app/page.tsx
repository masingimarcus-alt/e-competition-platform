'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Gamepad2, Trophy, ShoppingBag, ChevronRight, Zap, Users } from 'lucide-react'
import { PageShell } from '@/components/page-shell'
import { LogoHeader } from '@/components/logo-header'
import { rentalConsoles, tournaments, marketplaceItems } from '@/lib/data'
import { cn } from '@/lib/utils'

const statusColors: Record<string, string> = {
  live: 'bg-green-500',
  upcoming: 'bg-[var(--blue)]',
  full: 'bg-red-500',
}

const statusLabels: Record<string, string> = {
  live: 'LIVE',
  upcoming: 'UPCOMING',
  full: 'FULL',
}

export default function HomePage() {
  const availableConsoles = rentalConsoles.filter(c => c.available)
  const activeCompetitions = tournaments.filter(t => t.status === 'live' || t.status === 'upcoming').slice(0, 3)
  const featuredProducts = marketplaceItems.slice(0, 4)

  return (
    <PageShell>
      <LogoHeader />

      <div className="px-4 space-y-6 pb-6">
        {/* Available Consoles Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Gamepad2 size={16} className="text-[var(--blue)]" />
              <h2 className="text-sm font-bold text-white">Available Consoles</h2>
            </div>
            <Link href="/rental" className="flex items-center gap-1 text-xs text-muted-foreground">
              View All <ChevronRight size={12} />
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {availableConsoles.map((console, idx) => (
              <motion.div
                key={console.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="shrink-0 w-40"
              >
                <Link href="/rental">
                  <div className="glass rounded-2xl p-3 border border-[var(--glass-border)] hover:border-[var(--blue)]/30 transition-colors">
                    <div className="relative h-24 mb-2 rounded-xl overflow-hidden bg-[var(--surface-2)]">
                      <Image
                        src={console.image}
                        alt={console.name}
                        fill
                        className="object-contain p-2"
                      />
                      <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded-md bg-green-500/20 border border-green-500/40">
                        <span className="text-[9px] font-bold text-green-400">AVAILABLE</span>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-white truncate">{console.name}</p>
                    <p className="text-[10px] text-muted-foreground">{console.model}</p>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-sm font-bold text-[var(--blue)]">{console.pricePerHour}</span>
                      <span className="text-[10px] text-muted-foreground">DZD/hr</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Active Competitions Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Trophy size={16} className="text-[var(--blue)]" />
              <h2 className="text-sm font-bold text-white">Active Competitions</h2>
            </div>
            <Link href="/tournaments" className="flex items-center gap-1 text-xs text-muted-foreground">
              View All <ChevronRight size={12} />
            </Link>
          </div>

          <div className="space-y-3">
            {activeCompetitions.map((tournament, idx) => (
              <motion.div
                key={tournament.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link href={`/tournaments/${tournament.id}`}>
                  <div className="glass rounded-2xl overflow-hidden border border-[var(--glass-border)] hover:border-[var(--blue)]/30 transition-colors">
                    <div className="flex gap-3 p-3">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[var(--surface-2)] shrink-0">
                        <Image
                          src={tournament.cover}
                          alt={tournament.name}
                          fill
                          className="object-cover"
                        />
                        <div className={cn(
                          'absolute top-1 left-1 px-1.5 py-0.5 rounded-md',
                          statusColors[tournament.status] + '/20',
                          'border',
                          statusColors[tournament.status] + '/40'
                        )}>
                          <span className={cn(
                            'text-[8px] font-bold',
                            tournament.status === 'live' ? 'text-green-400' :
                            tournament.status === 'full' ? 'text-red-400' : 'text-[var(--blue)]'
                          )}>
                            {statusLabels[tournament.status]}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate">{tournament.name}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{tournament.game}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center gap-1">
                            <Zap size={10} className="text-[var(--blue)]" />
                            <span className="text-[10px] font-semibold text-[var(--blue)]">{tournament.prize}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users size={10} className="text-muted-foreground" />
                            <span className="text-[10px] text-muted-foreground">{tournament.registeredPlayers}/{tournament.maxPlayers}</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">{tournament.platform} - {tournament.format}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gaming Products Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShoppingBag size={16} className="text-[var(--blue)]" />
              <h2 className="text-sm font-bold text-white">Gaming Products</h2>
            </div>
            <Link href="/marketplace" className="flex items-center gap-1 text-xs text-muted-foreground">
              View All <ChevronRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {featuredProducts.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link href="/marketplace">
                  <div className="glass rounded-2xl p-3 border border-[var(--glass-border)] hover:border-[var(--blue)]/30 transition-colors">
                    <div className="relative h-24 mb-2 rounded-xl overflow-hidden bg-[var(--surface-2)]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain p-2"
                      />
                      {item.verified && (
                        <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded-md bg-[var(--blue)]/20 border border-[var(--blue)]/40">
                          <span className="text-[8px] font-bold text-[var(--blue)]">VERIFIED</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-white truncate">{item.name}</p>
                    <p className="text-[10px] text-muted-foreground">{item.condition}</p>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-sm font-bold text-[var(--blue)]">{item.price.toLocaleString()}</span>
                      <span className="text-[10px] text-muted-foreground">DZD</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  )
}
