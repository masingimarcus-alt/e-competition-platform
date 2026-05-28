import { PageShell } from '@/components/page-shell'
import { UserHeader } from '@/components/home/user-header'
import { StatsGrid } from '@/components/home/stats-grid'
import { HeroBanner } from '@/components/home/hero-banner'
import { ActivityFeed } from '@/components/home/activity-feed'
import { UpcomingMatches } from '@/components/home/upcoming-matches'

export default function HomePage() {
  return (
    <PageShell>
      <UserHeader />
      <StatsGrid />
      <HeroBanner />
      <UpcomingMatches />
      <ActivityFeed />
    </PageShell>
  )
}
