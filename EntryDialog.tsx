import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Entry, EntryCategory, ReflectionTheme } from '@/lib/types'

interface EntryDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (entry: Omit<Entry, 'id' | 'createdAt'>) => void
  entry?: Entry
  mode: 'add' | 'edit'
}

export function EntryDialog({ open, onOpenChange, onSave, entry, mode }: EntryDialogProps) {
  const [content, setContent] = useState('')
  const [source, setSource] = useState('')
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState<EntryCategory>('quote')
  const [theme, setTheme] = useState<ReflectionTheme | ''>('')
  const [personalNote, setPersonalNote] = useState('')
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    if (entry && mode === 'edit') {
      setContent(entry.content)
      setSource(entry.source || '')
      setAuthor(entry.author || '')
      setCategory(entry.category)
      setTheme(entry.theme || '')
      setPersonalNote(entry.personalNote || '')
      setLanguage(entry.language || 'en')
    } else {
      setContent('')
      setSource('')
      setAuthor('')
      setCategory('quote')
      setTheme('')
      setPersonalNote('')
      setLanguage('en')
    }
  }, [entry, mode, open])

  const handleSave = () => {
    if (!content.trim()) return
    
    onSave({
      content: content.trim(),
      source: source.trim() || undefined,
      author: author.trim() || undefined,
      category,
      theme: theme || undefined,
      personalNote: personalNote.trim() || undefined,
      language,
    })
    
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">
            {mode === 'add' ? 'Add New Entry' : 'Edit Entry'}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="content">Content *</Label>
            <Textarea
              id="content"
              placeholder="Enter the quote, verse, or wisdom you want to remember..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[120px] font-heading text-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="author">Author</Label>
              <Input
                id="author"
                placeholder="e.g., Rumi, Socrates..."
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="source">Source</Label>
              <Input
                id="source"
                placeholder="e.g., Quran 2:286..."
                value={source}
                onChange={(e) => setSource(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={category} onValueChange={(value) => setCategory(value as EntryCategory)}>
                <SelectTrigger id="category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="quote">Quote</SelectItem>
                  <SelectItem value="verse">Verse</SelectItem>
                  <SelectItem value="poem">Poem</SelectItem>
                  <SelectItem value="song">Song</SelectItem>
                  <SelectItem value="saying">Saying</SelectItem>
                  <SelectItem value="note">Note</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="theme">Theme</Label>
              <Select value={theme} onValueChange={(value) => setTheme(value as ReflectionTheme)}>
                <SelectTrigger id="theme">
                  <SelectValue placeholder="Select theme..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="philosophical">Philosophical</SelectItem>
                  <SelectItem value="spiritual">Spiritual</SelectItem>
                  <SelectItem value="historical">Historical</SelectItem>
                  <SelectItem value="movie">Movie Quotes</SelectItem>
                  <SelectItem value="personal">Personal Notes</SelectItem>
                  <SelectItem value="literary">Literary</SelectItem>
                  <SelectItem value="wisdom">Ancient Wisdom</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger id="language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="tr">Türkçe</SelectItem>
                <SelectItem value="ar">العربية</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="personalNote">Personal Reflection</Label>
            <Textarea
              id="personalNote"
              placeholder="Why does this resonate with you? What does it remind you of?"
              value={personalNote}
              onChange={(e) => setPersonalNote(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!content.trim()}>
            {mode === 'add' ? 'Add Entry' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
