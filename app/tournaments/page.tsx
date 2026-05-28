'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Users, Zap, Clock, ChevronRight, Search, Filter } from 'lucide-react'
import { PageShell } from '@/components/page-shell'
import { tournaments } from '@/lib/data'

const statusConfig: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  live:     { label: 'Live',     color: 'text-red-400',   bg: 'bg-red-400/10',   dot: 'bg-red-400' },
  upcoming: { label: 'Soon',     color: 'text-amber-400', bg: 'bg-amber-400/10', dot: 'bg-amber-400' },
  full:     { label: 'Full',     color: 'text-muted-foreground', bg: 'bg-[var(--surface-3)]', dot: 'bg-gray-500' },
  finished: { label: 'Finished', color: 'text-muted-foreground', bg: 'bg-[var(--surface-3)]', dot: 'bg-gray-500' },
}

const filters = ['All', 'Live', 'Upcoming', 'Free Entry']

export default function TournamentsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = tournaments.filter((t) => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.game.toLowerCase().includes(search.toLowerCase())
    if (activeFilter === 'All') return matchSearch
    if (activeFilter === 'Live') return matchSearch && t.status === 'live'
    if (activeFilter === 'Upcoming') return matchSearch && t.status === 'upcoming'
    if (activeFilter === 'Free Entry') return matchSearch && t.entryFee === 'Free'
    return matchSearch
  })

  return (
    <PageShell>
      {/* Header */}
      <div className="px-4 pt-14 pb-4">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-2xl font-black text-white">Compete</h1>
            <p className="text-xs text-muted-foreground mt-0.5">{tournaments.length} active tournaments</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[var(--blue-dim)] border border-[var(--blue)]/30 flex items-center justify-center">
            <Trophy size={18} className="text-[var(--blue)]" />
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tournaments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full glass rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-[var(--blue)]/50 border border-transparent transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {filters.map((f) => (
            <motion.button
              key={f}
              whileTap={{ scale: 0.93 }}
              onClick={() => setActiveFilter(f)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeFilter === f
                  ? 'bg-[var(--blue)] text-[#050505]'
                  : 'glass text-muted-foreground'
              }`}
            >
              {f}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tournament Cards */}
      <div className="px-4 space-y-4">
        <AnimatePresence mode="wait">
          {filtered.map((t, i) => {
            const status = statusConfig[t.status]
            const slotsLeft = t.maxPlayers - t.registeredPlayers
            const fillPercent = (t.registeredPlayers / t.maxPlayers) * 100

            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link href={`/tournaments/${t.id}`}>
                  <motion.div whileTap={{ scale: 0.98 }} className="glass rounded-3xl overflow-hidden card-hover">
                    {/* Cover image */}
                    <div className="relative h-44">
                      <Image src={t.cover} alt={t.name} fill className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0f] via-[#0d0d0f]/40 to-transparent" />

                      {/* Status badge */}
                      <div className={`absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full ${status.bg}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot} ${t.status === 'live' ? 'pulse-dot' : ''}`} />
                        <span className={`text-[11px] font-bold ${status.color}`}>{status.label}</span>
                      </div>

                      {/* Entry fee */}
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full glass">
                        <span className="text-[11px] font-semibold text-white">{t.entryFee}</span>
                      </div>

                      {/* Prize */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                        <Zap size={13} className="text-[var(--blue)]" />
                        <span className="text-lg font-black text-white">{t.prize}</span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="text-base font-bold text-white text-balance leading-tight">{t.name}</h3>
                          <span className="text-xs text-muted-foreground">{t.game} · {t.platform}</span>
                        </div>
                        <div className="w-8 h-8 rounded-xl bg-[var(--blue-dim)] flex items-center justify-center shrink-0 mt-0.5">
                          <ChevronRight size={15} className="text-[var(--blue)]" />
                        </div>
                      </div>

                      {/* Players progress */}
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-1.5">
                            <Users size={12} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{t.registeredPlayers} / {t.maxPlayers} players</span>
                          </div>
                          {slotsLeft > 0 ? (
                            <span className="text-xs font-semibold text-amber-400">{slotsLeft} slots left</span>
                          ) : (
                            <span className="text-xs font-semibold text-muted-foreground">Full</span>
                          )}
                        </div>
                        <div className="h-1.5 rounded-full bg-[var(--surface-3)] overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-[var(--blue)]"
                            initial={{ width: 0 }}
                            animate={{ width: `${fillPercent}%` }}
                            transition={{ duration: 0.8, delay: 0.2 + i * 0.07 }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center gap-1.5">
                          <Clock size={11} className="text-muted-foreground" />
                          <span className="text-[11px] text-muted-foreground">{new Date(t.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                        <span className="text-muted-foreground text-[11px]">·</span>
                        <span className="text-[11px] text-muted-foreground">{t.format}</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Trophy size={40} className="text-muted-foreground mx-auto mb-3 opacity-30" />
            <p className="text-muted-foreground text-sm">No tournaments found</p>
          </div>
        )}
      </div>
    </PageShell>
  )
}
