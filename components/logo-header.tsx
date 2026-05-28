'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Bell, Settings } from 'lucide-react'

export function LogoHeader() {
  return (
    <div className="px-4 pt-12 pb-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative h-10 w-44"
        >
          <Image
            src="/images/logo.jpg"
            alt="E-Competition"
            fill
            className="object-contain object-left"
            priority
          />
        </motion.div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 rounded-xl glass flex items-center justify-center relative"
          >
            <Bell size={18} className="text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--blue)] pulse-dot" />
          </motion.button>
          <Link href="/admin">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-xl glass flex items-center justify-center"
            >
              <Settings size={18} className="text-muted-foreground" />
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  )
}
