import { Entry, ReflectionTheme } from './types'

export const sampleEntries: Omit<Entry, 'id' | 'createdAt'>[] = [
  {
    content: "İlim ilim bilmektir, ilim kendini bilmektir. Sen kendin bilmezsen ya nice okumaktır.",
    author: "Yunus Emre",
    source: "Yunus Emre Divanı",
    language: "tr",
    category: "verse",
    theme: "spiritual",
    tags: ["self-knowledge", "tasavvuf", "reflection"]
  },
  {
    content: "Sorgulanmamış hayat yaşamaya değmez.",
    author: "Sokrates",
    source: "Platon, Apologia",
    language: "tr",
    category: "quote",
    theme: "philosophical",
    tags: ["self-knowledge", "philosophy", "reflection"]
  },
  {
    content: "The unexamined life is not worth living.",
    author: "Socrates",
    source: "Plato, Apology",
    language: "en",
    category: "quote",
    theme: "philosophical",
    tags: ["self-knowledge", "philosophy", "reflection"]
  },
  {
    content: "So remember Me; I will remember you. And be grateful to Me and do not deny Me.",
    author: "Qur'an",
    source: "Al-Baqarah 2:152",
    language: "en",
    category: "verse",
    theme: "spiritual",
    tags: ["gratitude", "faith", "remembrance"]
  },
  {
    content: "The affair of the believer is amazing. All of his affair is good for him. If something good happens to him, he is grateful and that is good for him; if something harmful happens to him, he is patient and that is good for him.",
    author: "Prophet Muhammad (ﷺ)",
    source: "Sahih Muslim 2999",
    language: "en",
    category: "quote",
    theme: "spiritual",
    tags: ["patience", "gratitude", "faith"]
  },
  {
    content: "I think, therefore I am.",
    author: "René Descartes",
    source: "Discourse on the Method",
    language: "en",
    category: "quote",
    theme: "philosophical",
    tags: ["existence", "consciousness", "reason"]
  },
  {
    content: "Be the change that you wish to see in the world.",
    author: "Mahatma Gandhi",
    source: "Historical Records",
    language: "en",
    category: "quote",
    theme: "historical",
    tags: ["action", "change", "leadership"]
  },
  {
    content: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein",
    source: "Letters and Papers",
    language: "en",
    category: "quote",
    theme: "historical",
    tags: ["opportunity", "perseverance", "wisdom"]
  },
  {
    content: "May the Force be with you.",
    author: "Star Wars",
    source: "Star Wars (1977)",
    language: "en",
    category: "quote",
    theme: "movie",
    tags: ["hope", "courage", "blessing"]
  },
  {
    content: "Life is like a box of chocolates. You never know what you're gonna get.",
    author: "Forrest Gump",
    source: "Forrest Gump (1994)",
    language: "en",
    category: "quote",
    theme: "movie",
    tags: ["life", "uncertainty", "acceptance"]
  },
  {
    content: "Do not go gentle into that good night. Rage, rage against the dying of the light.",
    author: "Dylan Thomas",
    source: "Collected Poems",
    language: "en",
    category: "poem",
    theme: "literary",
    tags: ["death", "resistance", "life"]
  },
  {
    content: "Two roads diverged in a wood, and I took the one less traveled by, And that has made all the difference.",
    author: "Robert Frost",
    source: "The Road Not Taken",
    language: "en",
    category: "poem",
    theme: "literary",
    tags: ["choice", "individuality", "life-path"]
  },
  {
    content: "Know thyself.",
    author: "Ancient Greek",
    source: "Temple of Apollo at Delphi",
    language: "en",
    category: "saying",
    theme: "wisdom",
    tags: ["self-knowledge", "wisdom", "ancient"]
  },
  {
    content: "This too shall pass.",
    author: "Persian Proverb",
    source: "Ancient Wisdom",
    language: "en",
    category: "saying",
    theme: "wisdom",
    tags: ["impermanence", "patience", "perspective"]
  },
  {
    content: "The only true wisdom is in knowing you know nothing.",
    author: "Socrates",
    source: "Via Plato",
    language: "en",
    category: "quote",
    theme: "philosophical",
    tags: ["wisdom", "humility", "knowledge"]
  }
]

export function initializeSampleData(): Entry[] {
  const baseTime = Date.now()
  return sampleEntries.map((entry, index) => ({
    ...entry,
    id: `sample-${index}-${baseTime}`,
    createdAt: baseTime - (index * 1000 * 60 * 60),
    isFavorite: false,
    reflectionCount: 0,
    likeCount: 0
  }))
}
