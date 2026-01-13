import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { ReflectionTheme } from '@/lib/types'
import { BookOpen, Church, Clock, FilmSlate, Notebook, BookBookmark, Lightbulb } from '@phosphor-icons/react'

interface WelcomeDialogProps {
  open: boolean
  onComplete: (selectedThemes: ReflectionTheme[]) => void
}

const themeConfig: Record<ReflectionTheme, { icon: React.ComponentType<any>; label: string; description: string; color: string }> = {
  philosophical: {
    icon: Lightbulb,
    label: 'Philosophical',
    description: 'Deep thoughts from great philosophers',
    color: 'text-purple-600'
  },
  spiritual: {
    icon: Church,
    label: 'Spiritual',
    description: 'Religious verses and spiritual wisdom',
    color: 'text-blue-600'
  },
  historical: {
    icon: Clock,
    label: 'Historical',
    description: 'Quotes from historical figures',
    color: 'text-amber-600'
  },
  movie: {
    icon: FilmSlate,
    label: 'Movie Quotes',
    description: 'Memorable lines from films',
    color: 'text-red-600'
  },
  personal: {
    icon: Notebook,
    label: 'Personal Notes',
    description: "Your own notes and family sayings",
    color: 'text-green-600'
  },
  literary: {
    icon: BookBookmark,
    label: 'Literary',
    description: 'Poetry and literature excerpts',
    color: 'text-indigo-600'
  },
  wisdom: {
    icon: BookOpen,
    label: 'Ancient Wisdom',
    description: 'Proverbs and timeless sayings',
    color: 'text-orange-600'
  }
}

export function WelcomeDialog({ open, onComplete }: WelcomeDialogProps) {
  const [selectedThemes, setSelectedThemes] = useState<ReflectionTheme[]>([])

  const toggleTheme = (theme: ReflectionTheme) => {
    setSelectedThemes(prev =>
      prev.includes(theme)
        ? prev.filter(t => t !== theme)
        : [...prev, theme]
    )
  }

  const handleContinue = () => {
    onComplete(selectedThemes)
  }

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="font-heading text-3xl text-center mb-2">
            Welcome to Sada
          </DialogTitle>
          <DialogDescription className="text-center text-base">
            Choose the types of reflections that resonate with you. You can always change this later.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 py-6">
          {(Object.keys(themeConfig) as ReflectionTheme[]).map((theme) => {
            const config = themeConfig[theme]
            const isSelected = selectedThemes.includes(theme)
            const Icon = config.icon

            return (
              <Button
                key={theme}
                variant={isSelected ? 'default' : 'outline'}
                className="h-auto p-4 flex flex-col items-start gap-2 transition-all hover:scale-[1.02]"
                onClick={() => toggleTheme(theme)}
              >
                <div className="flex items-center gap-2 w-full">
                  <Icon className={`h-5 w-5 ${isSelected ? '' : config.color}`} />
                  <span className="font-medium">{config.label}</span>
                </div>
                <span className={`text-xs text-left ${isSelected ? 'opacity-90' : 'text-muted-foreground'}`}>
                  {config.description}
                </span>
              </Button>
            )
          })}
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 text-sm text-muted-foreground text-center sm:text-left">
            {selectedThemes.length === 0 
              ? "Select themes or continue to see all reflections"
              : `${selectedThemes.length} theme${selectedThemes.length !== 1 ? 's' : ''} selected`
            }
          </div>
          <Button onClick={handleContinue} size="lg">
            Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
