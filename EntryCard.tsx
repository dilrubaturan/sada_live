import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Entry } from '@/lib/types'
import { motion } from 'framer-motion'
import { Heart, ThumbsUp } from '@phosphor-icons/react'

interface EntryCardProps {
  entry: Entry
  onClick: () => void
  onToggleFavorite?: (e: React.MouseEvent) => void
}

const categoryLabels: Record<Entry['category'], string> = {
  quote: 'Quote',
  verse: 'Verse',
  poem: 'Poem',
  song: 'Song',
  saying: 'Saying',
  note: 'Note',
}

const categoryColors: Record<Entry['category'], string> = {
  quote: 'bg-accent/20 text-accent-foreground',
  verse: 'bg-primary/20 text-primary',
  poem: 'bg-secondary/40 text-secondary-foreground',
  song: 'bg-muted text-muted-foreground',
  saying: 'bg-accent/30 text-accent-foreground',
  note: 'bg-primary/10 text-primary',
}

export function EntryCard({ entry, onClick, onToggleFavorite }: EntryCardProps) {
  const truncateContent = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength) + '...'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <Card
        className="p-6 cursor-pointer transition-all hover:shadow-lg border-border bg-card relative"
        onClick={onClick}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex flex-wrap gap-2">
            <Badge className={categoryColors[entry.category]}>
              {categoryLabels[entry.category]}
            </Badge>
            {entry.theme && (
              <Badge variant="outline" className="text-xs">
                {entry.theme}
              </Badge>
            )}
            {entry.likeCount && entry.likeCount > 0 && (
              <Badge variant="secondary" className="text-xs gap-1">
                <ThumbsUp className="h-3 w-3" weight="fill" />
                {entry.likeCount}
              </Badge>
            )}
          </div>
          {onToggleFavorite && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 -mt-2 -mr-2"
              onClick={onToggleFavorite}
            >
              <Heart
                weight={entry.isFavorite ? 'fill' : 'regular'}
                className={`h-5 w-5 ${entry.isFavorite ? 'text-accent' : 'text-muted-foreground'}`}
              />
            </Button>
          )}
        </div>
        
        <p className="font-heading text-xl leading-relaxed text-card-foreground mb-3">
          {truncateContent(entry.content)}
        </p>
        
        {(entry.author || entry.source) && (
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            {entry.author && entry.author}
            {entry.author && entry.source && ' — '}
            {entry.source}
          </p>
        )}
      </Card>
    </motion.div>
  )
}
