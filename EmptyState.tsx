import { Button } from '@/components/ui/button'
import { Plus } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface EmptyStateProps {
  onAddClick: () => void
}

export function EmptyState({ onAddClick }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
    >
      <div className="max-w-md space-y-6">
        <h2 className="font-heading text-3xl text-foreground">
          Your sanctuary awaits
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Begin collecting the words and wisdom that shape your values. 
          Each entry is a reminder of what matters most.
        </p>
        <Button onClick={onAddClick} size="lg" className="mt-4">
          <Plus className="mr-2" />
          Add Your First Entry
        </Button>
      </div>
    </motion.div>
  )
}
