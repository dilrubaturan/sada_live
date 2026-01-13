import { useState, useMemo } from 'react'
import { Entry, JournalEntry } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { ArrowClockwise, CheckCircle, NotePencil, Heart, X, ThumbsUp } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { getTodayDateString, getSimilarEntries } from '@/lib/dailyReflection'
import { motion, AnimatePresence } from 'framer-motion'

interface DailyReflectionProps {
  entry: Entry | null
  onRefresh: () => void
  onJournalAdd: (content: string) => void
  hasReflectedToday: boolean
  onMarkReflected: () => void
  onToggleLike?: (entry: Entry) => void
  allEntries?: Entry[]
  onSelectEntry?: (entry: Entry) => void
}

export function DailyReflection({
  entry,
  onRefresh,
  onJournalAdd,
  hasReflectedToday,
  onMarkReflected,
  onToggleLike,
  allEntries = [],
  onSelectEntry,
}: DailyReflectionProps) {
  const [showJournal, setShowJournal] = useState(false)
  const [journalContent, setJournalContent] = useState('')
  const [showSimilar, setShowSimilar] = useState(false)

  const similarEntries = useMemo(() => {
    if (!entry || !allEntries || allEntries.length === 0) return []
    return getSimilarEntries(entry, allEntries, 3)
  }, [entry, allEntries])

  const handleJournalSubmit = () => {
    if (!journalContent.trim()) {
      toast.error('Please write something first')
      return
    }

    onJournalAdd(journalContent)
    setJournalContent('')
    setShowJournal(false)
    toast.success('Journal entry saved')
  }

  const handleMarkReflected = () => {
    onMarkReflected()
    toast.success('Marked as reflected ✓')
  }

  const handleLike = () => {
    if (entry && onToggleLike) {
      onToggleLike(entry)
    }
  }

  if (!entry) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="pt-12 pb-12 text-center">
          <p className="text-muted-foreground mb-4">
            Loading today's reflection...
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg font-medium text-foreground">
              Today's Reflection
            </CardTitle>
            {hasReflectedToday && (
              <CheckCircle weight="fill" className="text-accent h-5 w-5" />
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onRefresh}
            title="Get a different reflection"
          >
            <ArrowClockwise className="h-4 w-4" />
          </Button>
        </div>
        <CardDescription className="text-muted-foreground">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <blockquote className="font-heading text-2xl font-normal text-foreground leading-relaxed italic">
              "{entry.content}"
            </blockquote>
            {entry.isFavorite && (
              <Heart weight="fill" className="text-accent h-5 w-5 flex-shrink-0 mt-1" />
            )}
          </div>

          {(entry.author || entry.source) && (
            <p className="text-sm text-muted-foreground uppercase tracking-wide">
              {entry.author && `— ${entry.author}`}
              {entry.author && entry.source && ', '}
              {entry.source}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs">
              {entry.category}
            </Badge>
            {entry.theme && (
              <Badge variant="outline" className="text-xs">
                {entry.theme}
              </Badge>
            )}
            {entry.language && entry.language !== 'en' && (
              <Badge variant="outline" className="text-xs uppercase">
                {entry.language}
              </Badge>
            )}
            {entry.likeCount && entry.likeCount > 0 && (
              <Badge variant="secondary" className="text-xs gap-1">
                <ThumbsUp className="h-3 w-3" weight="fill" />
                {entry.likeCount}
              </Badge>
            )}
          </div>

          {entry.personalNote && (
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground italic">
                {entry.personalNote}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {!hasReflectedToday && (
            <Button onClick={handleMarkReflected} variant="default" size="sm">
              <CheckCircle className="mr-2 h-4 w-4" />
              Mark as Reflected
            </Button>
          )}

          {onToggleLike && (
            <Button
              onClick={handleLike}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <ThumbsUp className="h-4 w-4" weight="regular" />
              Like {entry.likeCount ? `(${entry.likeCount})` : ''}
            </Button>
          )}

          <Button
            onClick={() => setShowJournal(!showJournal)}
            variant="outline"
            size="sm"
          >
            <NotePencil className="mr-2 h-4 w-4" />
            Quick Journal
          </Button>

          {similarEntries.length > 0 && (
            <Button
              onClick={() => setShowSimilar(!showSimilar)}
              variant="outline"
              size="sm"
            >
              Similar ({similarEntries.length})
            </Button>
          )}
        </div>

        {showJournal && (
          <div className="space-y-3 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-foreground">
                How does this apply to your life today?
              </label>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setShowJournal(false)
                  setJournalContent('')
                }}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <Textarea
              placeholder="Write a quick reflection..."
              value={journalContent}
              onChange={(e) => setJournalContent(e.target.value)}
              rows={3}
              className="resize-none"
            />
            <div className="flex justify-end gap-2">
              <Button
                onClick={() => {
                  setShowJournal(false)
                  setJournalContent('')
                }}
                variant="ghost"
                size="sm"
              >
                Cancel
              </Button>
              <Button onClick={handleJournalSubmit} size="sm">
                Save Journal Entry
              </Button>
            </div>
          </div>
        )}

        <AnimatePresence>
          {showSimilar && similarEntries.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3 pt-4 border-t border-border overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-foreground">Similar Reflections</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowSimilar(false)}
                  className="h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-2">
                {similarEntries.map((similar) => (
                  <Card
                    key={similar.id}
                    className="p-4 cursor-pointer hover:bg-accent/5 transition-colors"
                    onClick={() => {
                      if (onSelectEntry) {
                        onSelectEntry(similar)
                        setShowSimilar(false)
                      }
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1 space-y-1">
                        <p className="font-heading text-sm leading-relaxed line-clamp-2">
                          {similar.content}
                        </p>
                        {(similar.author || similar.source) && (
                          <p className="text-xs text-muted-foreground">
                            {similar.author && `— ${similar.author}`}
                            {similar.author && similar.source && ', '}
                            {similar.source}
                          </p>
                        )}
                        <div className="flex gap-1 flex-wrap">
                          <Badge variant="outline" className="text-xs">
                            {similar.category}
                          </Badge>
                          {similar.theme && (
                            <Badge variant="outline" className="text-xs">
                              {similar.theme}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        {similar.isFavorite && (
                          <Heart weight="fill" className="text-accent h-4 w-4" />
                        )}
                        {similar.likeCount && similar.likeCount > 0 && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <ThumbsUp className="h-3 w-3" weight="fill" />
                            {similar.likeCount}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}
