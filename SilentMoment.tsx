import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play, Pause, Check } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

interface SilentMomentProps {
  onComplete: () => void
  onSkip: () => void
}

export function SilentMoment({ onComplete, onSkip }: SilentMomentProps) {
  const [isActive, setIsActive] = useState(false)
  const [duration, setDuration] = useState(60)
  const [timeLeft, setTimeLeft] = useState(duration)
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale' | 'idle'>('idle')
  const [showBreathingGuide, setShowBreathingGuide] = useState(true)

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else if (timeLeft === 0 && isActive) {
      handleComplete()
    }
  }, [isActive, timeLeft])

  useEffect(() => {
    if (isActive && showBreathingGuide) {
      const breathingCycle = setInterval(() => {
        setBreathingPhase((prev) => {
          if (prev === 'idle' || prev === 'exhale') return 'inhale'
          if (prev === 'inhale') return 'hold'
          if (prev === 'hold') return 'exhale'
          return 'inhale'
        })
      }, 4000)
      
      return () => clearInterval(breathingCycle)
    }
  }, [isActive, showBreathingGuide])

  const handleStart = () => {
    setIsActive(true)
    setTimeLeft(duration)
  }

  const handlePause = () => {
    setIsActive(false)
  }

  const handleComplete = () => {
    setIsActive(false)
    onComplete()
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getBreathingText = () => {
    switch (breathingPhase) {
      case 'inhale':
        return 'Breathe In...'
      case 'hold':
        return 'Hold...'
      case 'exhale':
        return 'Breathe Out...'
      default:
        return 'Ready to begin'
    }
  }

  const durationOptions = [60, 120, 180, 300]

  return (
    <Card className="bg-gradient-to-br from-accent/5 to-primary/5 border-accent/20">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-foreground flex items-center gap-2">
          <span className="text-2xl">🧘</span>
          Silent Moment
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {!isActive && timeLeft === duration ? (
          <>
            <div className="text-center space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Take a moment to center yourself with a brief period of silence and mindful breathing.
              </p>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Duration</label>
                <div className="flex gap-2 justify-center flex-wrap">
                  {durationOptions.map((seconds) => (
                    <Button
                      key={seconds}
                      variant={duration === seconds ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setDuration(seconds)
                        setTimeLeft(seconds)
                      }}
                    >
                      {seconds / 60} min{seconds !== 60 ? 's' : ''}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 justify-center pt-2">
                <input
                  type="checkbox"
                  id="breathing-guide"
                  checked={showBreathingGuide}
                  onChange={(e) => setShowBreathingGuide(e.target.checked)}
                  className="rounded border-border"
                />
                <label htmlFor="breathing-guide" className="text-sm text-muted-foreground cursor-pointer">
                  Show breathing guide
                </label>
              </div>
            </div>

            <div className="flex gap-2 justify-center">
              <Button onClick={handleStart} size="lg" className="gap-2">
                <Play weight="fill" className="h-4 w-4" />
                Begin Silent Moment
              </Button>
              <Button onClick={onSkip} variant="ghost" size="lg">
                Skip
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center space-y-6">
              <div className="relative h-48 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {showBreathingGuide && (
                    <motion.div
                      key={breathingPhase}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.8 }}
                      className="absolute"
                    >
                      <motion.div
                        className="w-32 h-32 rounded-full bg-accent/20 flex items-center justify-center"
                        animate={{
                          scale: breathingPhase === 'inhale' ? 1.4 : breathingPhase === 'exhale' ? 0.8 : 1,
                        }}
                        transition={{ duration: 4, ease: 'easeInOut' }}
                      >
                        <div className="w-20 h-20 rounded-full bg-accent/40" />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {showBreathingGuide && (
                  <motion.p
                    key={breathingPhase}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute top-8 text-lg font-medium text-accent"
                  >
                    {getBreathingText()}
                  </motion.p>
                )}
              </div>

              <div className="space-y-2">
                <div className="text-5xl font-heading font-semibold text-foreground tabular-nums">
                  {formatTime(timeLeft)}
                </div>
                <p className="text-sm text-muted-foreground">
                  {isActive ? 'Stay present...' : 'Paused'}
                </p>
              </div>
            </div>

            <div className="flex gap-2 justify-center">
              {isActive ? (
                <Button onClick={handlePause} variant="outline" size="lg" className="gap-2">
                  <Pause weight="fill" className="h-4 w-4" />
                  Pause
                </Button>
              ) : (
                <Button onClick={() => setIsActive(true)} size="lg" className="gap-2">
                  <Play weight="fill" className="h-4 w-4" />
                  Resume
                </Button>
              )}
              <Button onClick={handleComplete} variant="secondary" size="lg" className="gap-2">
                <Check className="h-4 w-4" />
                Complete Early
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
