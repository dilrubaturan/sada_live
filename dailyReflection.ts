import { Entry, ReflectionTheme } from './types'

export function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0]
}

export function getRandomEntry(entries: Entry[], excludeId?: string): Entry | null {
  if (!entries || entries.length === 0) return null
  
  let availableEntries = entries
  if (excludeId) {
    availableEntries = entries.filter(e => e.id !== excludeId)
  }
  
  if (availableEntries.length === 0) return entries[0]
  
  const randomIndex = Math.floor(Math.random() * availableEntries.length)
  return availableEntries[randomIndex]
}

export function getSimilarEntries(entry: Entry, allEntries: Entry[], limit: number = 3): Entry[] {
  if (!entry || !allEntries || allEntries.length === 0) return []
  
  const scored = allEntries
    .filter(e => e.id !== entry.id)
    .map(e => {
      let score = 0
      
      if (e.theme === entry.theme) score += 5
      if (e.category === entry.category) score += 3
      if (e.author === entry.author && e.author) score += 4
      
      if (entry.tags && e.tags) {
        const commonTags = entry.tags.filter(tag => e.tags?.includes(tag))
        score += commonTags.length * 2
      }
      
      if (e.isFavorite) score += 2
      if (e.likeCount) score += e.likeCount * 0.5
      
      return { entry: e, score }
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
  
  return scored.map(item => item.entry)
}

export function getWeightedRandomEntry(entries: Entry[], selectedThemes?: ReflectionTheme[]): Entry | null {
  if (!entries || entries.length === 0) return null
  
  let filteredEntries = entries
  if (selectedThemes && selectedThemes.length > 0) {
    filteredEntries = entries.filter(e => 
      e.theme && selectedThemes.includes(e.theme)
    )
    
    if (filteredEntries.length === 0) {
      filteredEntries = entries
    }
  }
  
  const weightedEntries: { entry: Entry; weight: number }[] = filteredEntries.map(e => {
    let weight = 1
    
    if (e.isFavorite) weight += 4
    if (e.likeCount && e.likeCount > 0) weight += e.likeCount * 2
    
    return { entry: e, weight }
  })
  
  const totalWeight = weightedEntries.reduce((sum, item) => sum + item.weight, 0)
  let random = Math.random() * totalWeight
  
  for (const item of weightedEntries) {
    random -= item.weight
    if (random <= 0) {
      return item.entry
    }
  }
  
  return weightedEntries[0]?.entry || null
}

export function updateStreak(
  lastStreakDate: string | null,
  currentStreak: number
): { newStreak: number; isNewDay: boolean } {
  const today = getTodayDateString()
  
  if (lastStreakDate === today) {
    return { newStreak: currentStreak, isNewDay: false }
  }
  
  if (!lastStreakDate) {
    return { newStreak: 1, isNewDay: true }
  }
  
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayString = yesterday.toISOString().split('T')[0]
  
  if (lastStreakDate === yesterdayString) {
    return { newStreak: currentStreak + 1, isNewDay: true }
  }
  
  return { newStreak: 1, isNewDay: true }
}
