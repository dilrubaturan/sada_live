import { JournalEntry } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { CalendarBlank, Sparkle, Heart, CloudWarning } from '@phosphor-icons/react'

interface JournalHistoryProps {
  journalEntries: JournalEntry[]
}

export function JournalHistory({ journalEntries }: JournalHistoryProps) {
  if (!journalEntries || journalEntries.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="pt-12 pb-12 text-center">
          <CalendarBlank className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">
            No journal entries yet. Start reflecting on your daily values!
          </p>
        </CardContent>
      </Card>
    )
  }

  const sortedEntries = [...journalEntries].sort((a, b) => b.createdAt - a.createdAt)

  return (
    <Card className="bg-card border-border">
      <CardContent className="pt-6">
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-6">
            {sortedEntries.map((entry) => (
              <div
                key={entry.id}
                className="pb-6 border-b border-border last:border-0 last:pb-0 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <time className="text-sm font-medium text-foreground">
                    {new Date(entry.createdAt).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </time>
                  <time className="text-xs text-muted-foreground">
                    {new Date(entry.createdAt).toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </time>
                </div>

                {entry.gratitude && entry.gratitude.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Sparkle weight="fill" className="text-accent h-4 w-4" />
                      <p className="text-sm font-medium text-foreground">Grateful for:</p>
                    </div>
                    <ul className="space-y-1 pl-6">
                      {entry.gratitude.map((item, idx) => (
                        <li key={idx} className="text-sm text-foreground list-disc">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {entry.likedToday && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Heart weight="fill" className="text-accent h-4 w-4" />
                      <p className="text-sm font-medium text-foreground">What brought joy:</p>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed pl-6">
                      {entry.likedToday}
                    </p>
                  </div>
                )}

                {entry.upsetToday && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CloudWarning weight="fill" className="text-muted-foreground h-4 w-4" />
                      <p className="text-sm font-medium text-foreground">What was challenging:</p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed pl-6">
                      {entry.upsetToday}
                    </p>
                  </div>
                )}

                {entry.reflection && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Sparkle className="text-accent h-4 w-4" />
                      <p className="text-sm font-medium text-foreground">Reflection:</p>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed pl-6 italic">
                      {entry.reflection}
                    </p>
                  </div>
                )}

                {entry.content && (
                  <div className="space-y-2">
                    <p className="text-sm text-foreground leading-relaxed">
                      {entry.content}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
