import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Plus, X, Heart, HandHeart, CloudWarning, Sparkle } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

interface EnhancedDailyJournalProps {
  entryId?: string
  onSave: (entry: {
    gratitude: string[]
    likedToday: string
    upsetToday: string
    reflection: string
  }) => void
  hasJournaledToday: boolean
}

export function EnhancedDailyJournal({ entryId, onSave, hasJournaledToday }: EnhancedDailyJournalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [gratitudeItems, setGratitudeItems] = useState<string[]>(['', '', ''])
  const [likedToday, setLikedToday] = useState('')
  const [upsetToday, setUpsetToday] = useState('')
  const [reflection, setReflection] = useState('')

  const handleAddGratitudeItem = () => {
    if (gratitudeItems.length < 5) {
      setGratitudeItems([...gratitudeItems, ''])
    }
  }

  const handleRemoveGratitudeItem = (index: number) => {
    if (gratitudeItems.length > 1) {
      setGratitudeItems(gratitudeItems.filter((_, i) => i !== index))
    }
  }

  const handleGratitudeChange = (index: number, value: string) => {
    const newItems = [...gratitudeItems]
    newItems[index] = value
    setGratitudeItems(newItems)
  }

  const handleSave = () => {
    const filledGratitude = gratitudeItems.filter(item => item.trim())
    
    if (filledGratitude.length === 0 && !likedToday.trim() && !upsetToday.trim() && !reflection.trim()) {
      toast.error('Please fill in at least one section')
      return
    }

    onSave({
      gratitude: filledGratitude,
      likedToday: likedToday.trim(),
      upsetToday: upsetToday.trim(),
      reflection: reflection.trim(),
    })

    setGratitudeItems(['', '', ''])
    setLikedToday('')
    setUpsetToday('')
    setReflection('')
    setIsOpen(false)
    toast.success('Journal entry saved - your thoughts are now captured 🌟')
  }

  const handleCancel = () => {
    setIsOpen(false)
    setGratitudeItems(['', '', ''])
    setLikedToday('')
    setUpsetToday('')
    setReflection('')
  }

  if (hasJournaledToday && !isOpen) {
    return (
      <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-accent/30">
        <CardContent className="pt-6 pb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart weight="fill" className="text-accent h-6 w-6" />
              <div>
                <p className="font-medium text-foreground">Today's journal complete</p>
                <p className="text-sm text-muted-foreground">Your thoughts have been captured</p>
              </div>
            </div>
            <Button onClick={() => setIsOpen(true)} variant="outline" size="sm">
              Add More
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-foreground flex items-center gap-2">
          <HandHeart weight="fill" className="text-accent h-5 w-5" />
          Daily Journal
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Capture your gratitude, joys, and challenges to create peace of mind
        </CardDescription>
      </CardHeader>

      <CardContent>
        {!isOpen ? (
          <Button onClick={() => setIsOpen(true)} className="w-full" size="lg">
            <Plus className="mr-2 h-4 w-4" />
            Start Today's Journal
          </Button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkle weight="fill" className="text-accent h-4 w-4" />
                <label className="text-sm font-medium text-foreground">
                  What are you grateful for today?
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                List 3-5 things you're thankful for, big or small
              </p>
              <div className="space-y-2">
                <AnimatePresence>
                  {gratitudeItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex gap-2"
                    >
                      <Input
                        placeholder={`Gratitude #${index + 1}`}
                        value={item}
                        onChange={(e) => handleGratitudeChange(index, e.target.value)}
                        className="flex-1"
                      />
                      {gratitudeItems.length > 1 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveGratitudeItem(index)}
                          className="flex-shrink-0"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {gratitudeItems.length < 5 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddGratitudeItem}
                    className="w-full"
                  >
                    <Plus className="mr-2 h-3 w-3" />
                    Add another
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Heart weight="fill" className="text-accent h-4 w-4" />
                <label className="text-sm font-medium text-foreground">
                  What brought you joy today?
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                Moments, people, or experiences that made you smile
              </p>
              <Textarea
                placeholder="Today I loved when..."
                value={likedToday}
                onChange={(e) => setLikedToday(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CloudWarning weight="fill" className="text-muted-foreground h-4 w-4" />
                <label className="text-sm font-medium text-foreground">
                  What upset or bothered you?
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                Release it here - writing helps you let go and find peace
              </p>
              <Textarea
                placeholder="Today I felt upset when..."
                value={upsetToday}
                onChange={(e) => setUpsetToday(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkle className="text-accent h-4 w-4" />
                <label className="text-sm font-medium text-foreground">
                  Today's reflection
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                How does today's value or quote apply to your life?
              </p>
              <Textarea
                placeholder="This reminds me to..."
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button onClick={handleSave} className="flex-1" size="lg">
                Save Journal Entry
              </Button>
              <Button onClick={handleCancel} variant="outline" size="lg">
                Cancel
              </Button>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}
