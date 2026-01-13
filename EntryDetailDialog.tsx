import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Entry } from '@/lib/types'
import { Pencil, Trash, Heart, ThumbsUp } from '@phosphor-icons/react'
import { format } from 'date-fns'

interface EntryDetailDialogProps {
  entry: Entry | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onEdit: (entry: Entry) => void
  onDelete: (entry: Entry) => void
  onToggleFavorite?: (entry: Entry) => void
  onToggleLike?: (entry: Entry) => void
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

export function EntryDetailDialog({ entry, open, onOpenChange, onEdit, onDelete, onToggleFavorite, onToggleLike }: EntryDetailDialogProps) {
  if (!entry) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh]">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <DialogTitle className="sr-only">Entry Details</DialogTitle>
            <div className="flex flex-wrap gap-2">
              <Badge className={categoryColors[entry.category]}>
                {categoryLabels[entry.category]}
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
            <div className="flex gap-2">
              {onToggleLike && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onToggleLike(entry)}
                  title="Like this entry"
                >
                  <ThumbsUp className="h-4 w-4" />
                </Button>
              )}
              {onToggleFavorite && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onToggleFavorite(entry)}
                >
                  <Heart
                    weight={entry.isFavorite ? 'fill' : 'regular'}
                    className={`h-4 w-4 ${entry.isFavorite ? 'text-accent' : ''}`}
                  />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  onEdit(entry)
                  onOpenChange(false)
                }}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  onDelete(entry)
                }}
              >
                <Trash className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh]">
          <div className="space-y-6 py-4">
            <div>
              <p className="font-heading text-2xl leading-relaxed text-foreground whitespace-pre-wrap">
                {entry.content}
              </p>
            </div>

            {(entry.author || entry.source) && (
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  {entry.author && entry.author}
                  {entry.author && entry.source && ' — '}
                  {entry.source}
                </p>
              </div>
            )}

            {entry.personalNote && (
              <div className="border-t border-border pt-6">
                <h3 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                  Personal Reflection
                </h3>
                <p className="text-base leading-relaxed text-foreground whitespace-pre-wrap">
                  {entry.personalNote}
                </p>
              </div>
            )}

            <div className="border-t border-border pt-4">
              <p className="text-xs text-muted-foreground">
                Added {format(entry.createdAt, 'MMMM d, yyyy')}
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
