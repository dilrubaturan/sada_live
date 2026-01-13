import { Card, CardContent } from '@/components/ui/card'
import { Flame, BookOpen, Heart, NotePencil } from '@phosphor-icons/react'

interface StatsCardProps {
  streakCount: number
  totalEntries: number
  favoritesCount: number
  journalEntriesCount: number
}

export function StatsCard({
  streakCount,
  totalEntries,
  favoritesCount,
  journalEntriesCount,
}: StatsCardProps) {
  const stats = [
    {
      icon: Flame,
      label: 'Day Streak',
      value: streakCount,
      color: 'text-accent',
    },
    {
      icon: BookOpen,
      label: 'Total Entries',
      value: totalEntries,
      color: 'text-primary',
    },
    {
      icon: Heart,
      label: 'Favorites',
      value: favoritesCount,
      color: 'text-accent',
    },
    {
      icon: NotePencil,
      label: 'Journal Entries',
      value: journalEntriesCount,
      color: 'text-secondary-foreground',
    },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="bg-card border-border">
          <CardContent className="pt-6 pb-6 flex flex-col items-center text-center gap-2">
            <stat.icon className={`h-6 w-6 ${stat.color}`} weight="duotone" />
            <div className="text-3xl font-semibold text-foreground">
              {stat.value}
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide">
              {stat.label}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
