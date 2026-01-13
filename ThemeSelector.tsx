import { ReflectionTheme } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BookOpen, Church, Clock, FilmSlate, Notebook, BookBookmark, Lightbulb } from '@phosphor-icons/react'

interface ThemeSelectorProps {
  selectedThemes: ReflectionTheme[]
  onThemeToggle: (theme: ReflectionTheme) => void
  compact?: boolean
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

export function ThemeSelector({ selectedThemes, onThemeToggle, compact = false }: ThemeSelectorProps) {
  if (compact) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Reflection Themes</CardTitle>
          <CardDescription>
            Choose what types of reflections you'd like to see
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(themeConfig) as ReflectionTheme[]).map((theme) => {
              const config = themeConfig[theme]
              const isSelected = selectedThemes.includes(theme)
              const Icon = config.icon
              
              return (
                <Badge
                  key={theme}
                  variant={isSelected ? 'default' : 'outline'}
                  className="cursor-pointer transition-all hover:scale-105 px-3 py-2 text-sm"
                  onClick={() => onThemeToggle(theme)}
                >
                  <Icon className={`mr-2 h-4 w-4 ${isSelected ? '' : config.color}`} />
                  {config.label}
                </Badge>
              )
            })}
          </div>
          {selectedThemes.length === 0 && (
            <p className="text-xs text-muted-foreground mt-3">
              Select at least one theme to filter your daily reflections
            </p>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="font-heading text-2xl">Choose Your Reflection Themes</CardTitle>
        <CardDescription>
          Select the types of reflections you'd like to receive each day. You can choose multiple themes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(Object.keys(themeConfig) as ReflectionTheme[]).map((theme) => {
            const config = themeConfig[theme]
            const isSelected = selectedThemes.includes(theme)
            const Icon = config.icon
            
            return (
              <Button
                key={theme}
                variant={isSelected ? 'default' : 'outline'}
                className="h-auto p-4 flex flex-col items-start gap-2 transition-all hover:scale-[1.02]"
                onClick={() => onThemeToggle(theme)}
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
        {selectedThemes.length === 0 && (
          <p className="text-sm text-muted-foreground mt-4 text-center">
            No themes selected - you'll see reflections from all categories
          </p>
        )}
      </CardContent>
    </Card>
  )
}
