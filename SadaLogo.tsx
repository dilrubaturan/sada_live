import { motion } from 'framer-motion'

interface SadaLogoProps {
  size?: number
  animate?: boolean
  className?: string
}

export function SadaLogo({ size = 40, animate = true, className = '' }: SadaLogoProps) {
  const centerSize = size * 0.15
  const waveCount = 3
  const waves = Array.from({ length: waveCount }, (_, i) => i)

  return (
    <div className={`inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.circle
          cx="50"
          cy="50"
          r={centerSize * 5}
          fill="currentColor"
          className="text-primary"
          initial={{ scale: 0 }}
          animate={animate ? { scale: 1 } : { scale: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />

        {waves.map((index) => {
          const delay = index * 0.2
          const radius = 15 + index * 15
          const strokeWidth = 2.5 - index * 0.5

          return (
            <motion.circle
              key={index}
              cx="50"
              cy="50"
              r={radius}
              stroke="currentColor"
              strokeWidth={strokeWidth}
              fill="none"
              className="text-primary"
              initial={{ scale: 0, opacity: 0 }}
              animate={
                animate
                  ? {
                      scale: [0, 1, 1.1],
                      opacity: [0, 0.6, 0],
                    }
                  : { scale: 1, opacity: 0.3 }
              }
              transition={
                animate
                  ? {
                      duration: 2,
                      delay,
                      repeat: Infinity,
                      repeatDelay: 0.6,
                      ease: 'easeOut',
                    }
                  : { duration: 0 }
              }
            />
          )
        })}
      </svg>
    </div>
  )
}
