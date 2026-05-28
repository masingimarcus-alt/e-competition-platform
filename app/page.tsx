'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Gamepad2, Trophy, ShoppingBag, ChevronRight, Zap, Users, Star, Wrench } from 'lucide-react'
import { PageShell } from '@/components/page-shell'
import { LogoHeader } from '@/components/logo-header'
import { rentalConsoles, tournaments, marketplaceItems, currentUser } from '@/lib/data'
import { cn } from '@/lib/utils'

const statusColors: Record<string, string> = {
  live:     'bg-green-500',
  upcoming: 'bg-[var(--blue)]',
  full:     'bg-red-500',
}
const statusLabels: Record<string, string> = {
  live:     'LIVE',
  upcoming: 'UPCOMING',
  full:     'FULL',
}

const quickActions = [
  { label: 'Rent',     icon: Gamepad2,    href: '/rental',      color: 'text-[var(--blue)]', bg: 'bg-[var(--blue-dim)]' },
  { label: 'Compete',  icon: Trophy,      href: '/tournaments', color: 'text-amber-400',      bg: 'bg-amber-400/10'      },
  { label: 'Buy/Sell', icon: ShoppingBag, href: '/marketplace', color: 'text-purple-400',     bg: 'bg-purple-400/10'     },
  { label: 'Repair',   icon: Wrench,      href: '/marketplace', color: 'text-emerald-400',    bg: 'bg-emerald-400/10'    },
]

export default function HomePage() {
  const availableConsoles  = rentalConsoles.filter((c) => c.available)
  const activeCompetitions = tournaments.filter((t) => t.status === 'live' || t.status === 'upcoming').slice(0, 3)
  const featuredProducts   = marketplaceItems.slice(0, 4)

  return (
    <PageShell>
      <LogoHeader />

      <div className="px-4 space-y-6 pb-6">

        {/* Welcome hero */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl overflow-hidden relative"
        >
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--blue)]/10 via-transparent to-transparent" />
          <div className="relative px-5 pt-5 pb-4">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-[var(--blue)]/30 shrink-0">
                <Image src={currentUser.avatar} alt={currentUser.username} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground">Welcome back,</p>
                <h1 className="text-lg font-black text-white truncate">{currentUser.username}</h1>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--blue-dim)]">
                    <Zap size={10} className="text-[var(--blue)]" />
                    <span className="text-[10px] font-bold text-[var(--blue)]">Lv {currentUser.level}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{currentUser.rank}</span>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] text-muted-foreground">{currentUser.xp.toLocaleString()} XP</span>
                <span className="text-[10px] text-muted-foreground">Next: {currentUser.xpNext.toLocaleString()}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--surface-3)] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentUser.xp / currentUser.xpNext) * 100}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                  className="h-full rounded-full bg-[var(--blue)]"
                  style={{ boxShadow: '0 0 8px var(--blue)' }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick actions */}
        <div className="grid grid-cols-4 gap-2">
          {quickActions.map(({ label, icon: Icon, href, color, bg }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <Link href={href}>
                <motion.div whileTap={{ scale: 0.92 }} className="flex flex-col items-center gap-2 py-3 glass rounded-2xl">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', bg)}>
                    <Icon size={18} className={color} />
                  </div>
                  <span className="text-[10px] font-semibold text-muted-foreground">{label}</span>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
        {/* Available Consoles Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Gamepad2 size={16} className="text-[var(--blue)]" />
              <h2 className="text-sm font-bold text-white">Available Consoles</h2>
            </div>
            <Link href="/rental" className="flex items-center gap-1 text-xs text-[var(--blue)] font-semibold">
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
            <Link href="/tournaments" className="flex items-center gap-1 text-xs text-[var(--blue)] font-semibold">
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
            <Link href="/marketplace" className="flex items-center gap-1 text-xs text-[var(--blue)] font-semibold">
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
