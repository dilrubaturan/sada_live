import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { DownloadSimple, X } from '@phosphor-icons/react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showPrompt, setShowPrompt] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const hasDismissed = localStorage.getItem('sada-install-dismissed')
    if (hasDismissed) {
      setDismissed(true)
      return
    }

    const isStandalone = window.matchMedia('(display-mode: standalone)').matches
    if (isStandalone) {
      return
    }

    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setShowPrompt(true)
    }

    window.addEventListener('beforeinstallprompt', handler)

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    await deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === 'accepted') {
      setShowPrompt(false)
      setDeferredPrompt(null)
    }
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    localStorage.setItem('sada-install-dismissed', 'true')
    setDismissed(true)
  }

  if (!showPrompt || dismissed) return null

  return (
    <Card className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 p-4 shadow-lg z-50 border-2 border-primary/20">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <h3 className="font-heading font-semibold text-lg mb-1">
            Install Sada
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            Add Sada to your home screen for quick access and a better experience.
          </p>
          <div className="flex gap-2">
            <Button onClick={handleInstall} size="sm" className="gap-2">
              <DownloadSimple />
              Install
            </Button>
            <Button onClick={handleDismiss} size="sm" variant="outline">
              Not Now
            </Button>
          </div>
        </div>
        <Button
          onClick={handleDismiss}
          size="icon"
          variant="ghost"
          className="h-8 w-8 shrink-0"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  )
}
