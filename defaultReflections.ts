import { Entry, ReflectionTheme } from './types'

export const defaultReflections: Omit<Entry, 'id' | 'createdAt' | 'isFavorite' | 'reflectionCount' | 'likeCount'>[] = [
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
  },
  {
    content: "What we think, we become.",
    author: "Buddha",
    source: "Dhammapada",
    language: "en",
    category: "quote",
    theme: "spiritual",
    tags: ["mindfulness", "thoughts", "transformation"]
  },
  {
    content: "It is during our darkest moments that we must focus to see the light.",
    author: "Aristotle",
    source: "Ancient Philosophy",
    language: "en",
    category: "quote",
    theme: "philosophical",
    tags: ["hope", "perseverance", "wisdom"]
  },
  {
    content: "The journey of a thousand miles begins with one step.",
    author: "Lao Tzu",
    source: "Tao Te Ching",
    language: "en",
    category: "quote",
    theme: "wisdom",
    tags: ["beginning", "action", "journey"]
  },
  {
    content: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
    author: "Ralph Waldo Emerson",
    source: "Essays",
    language: "en",
    category: "quote",
    theme: "literary",
    tags: ["authenticity", "individuality", "courage"]
  },
  {
    content: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    source: "Stanford Commencement Address",
    language: "en",
    category: "quote",
    theme: "historical",
    tags: ["passion", "work", "excellence"]
  },
  {
    content: "Life moves pretty fast. If you don't stop and look around once in a while, you could miss it.",
    author: "Ferris Bueller",
    source: "Ferris Bueller's Day Off (1986)",
    language: "en",
    category: "quote",
    theme: "movie",
    tags: ["presence", "awareness", "life"]
  },
  {
    content: "Hope is a good thing, maybe the best of things, and no good thing ever dies.",
    author: "Andy Dufresne",
    source: "The Shawshank Redemption (1994)",
    language: "en",
    category: "quote",
    theme: "movie",
    tags: ["hope", "perseverance", "faith"]
  },
  {
    content: "We accept the love we think we deserve.",
    author: "Stephen Chbosky",
    source: "The Perks of Being a Wallflower",
    language: "en",
    category: "quote",
    theme: "literary",
    tags: ["self-worth", "love", "acceptance"]
  },
  {
    content: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien",
    source: "The Fellowship of the Ring",
    language: "en",
    category: "poem",
    theme: "literary",
    tags: ["journey", "purpose", "exploration"]
  },
  {
    content: "Yesterday is history, tomorrow is a mystery, but today is a gift. That is why it is called the present.",
    author: "Master Oogway",
    source: "Kung Fu Panda (2008)",
    language: "en",
    category: "quote",
    theme: "movie",
    tags: ["presence", "mindfulness", "gratitude"]
  },
  {
    content: "Our lives begin to end the day we become silent about things that matter.",
    author: "Martin Luther King Jr.",
    source: "Speeches",
    language: "en",
    category: "quote",
    theme: "historical",
    tags: ["courage", "justice", "voice"]
  },
  {
    content: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
    source: "Ancient Wisdom",
    language: "en",
    category: "saying",
    theme: "wisdom",
    tags: ["action", "timing", "beginning"]
  },
  {
    content: "When you arise in the morning, think of what a precious privilege it is to be alive - to breathe, to think, to enjoy, to love.",
    author: "Marcus Aurelius",
    source: "Meditations",
    language: "en",
    category: "quote",
    theme: "philosophical",
    tags: ["gratitude", "life", "awareness"]
  },
  {
    content: "The wound is the place where the Light enters you.",
    author: "Rumi",
    source: "Masnavi",
    language: "en",
    category: "poem",
    theme: "spiritual",
    tags: ["healing", "transformation", "light"]
  },
  {
    content: "Fall seven times, stand up eight.",
    author: "Japanese Proverb",
    source: "Traditional Wisdom",
    language: "en",
    category: "saying",
    theme: "wisdom",
    tags: ["resilience", "perseverance", "courage"]
  }
]

export function getDefaultReflectionsAsEntries(): Entry[] {
  const baseTime = Date.now()
  return defaultReflections.map((reflection, index) => ({
    ...reflection,
    id: `default-${index}`,
    createdAt: baseTime - (index * 1000 * 60 * 60),
    isFavorite: false,
    reflectionCount: 0,
    likeCount: 0
  }))
}
