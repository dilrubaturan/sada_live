export type EntryCategory = 'quote' | 'verse' | 'poem' | 'song' | 'saying' | 'note'

export type ReflectionTheme = 'philosophical' | 'spiritual' | 'historical' | 'movie' | 'personal' | 'literary' | 'wisdom'

export interface Entry {
  id: string
  content: string
  source?: string
  category: EntryCategory
  theme?: ReflectionTheme
  personalNote?: string
  createdAt: number
  isFavorite?: boolean
  reflectionCount?: number
  likeCount?: number
  language?: string
  author?: string
  tags?: string[]
}

export interface JournalEntry {
  id: string
  date: string
  createdAt: number
  entryId?: string
  
  gratitude?: string[]
  likedToday?: string
  upsetToday?: string
  reflection?: string
  
  content?: string
}

export interface UserSettings {
  reminderEnabled: boolean
  reminderTime: string
  lastReflectionDate: string | null
  streakCount: number
  lastStreakDate: string | null
  selectedThemes: ReflectionTheme[]
}

export interface DailyReflection {
  date: string
  entryId: string
  reflected: boolean
}
