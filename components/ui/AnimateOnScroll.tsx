'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import * as variants from '@/lib/variants'

interface AnimateOnScrollProps {
  children: React.ReactNode
  variant?: keyof typeof variants
  delay?: number
  className?: string
}

export default function AnimateOnScroll({
  children,
  variant = 'fadeUp',
  delay = 0,
  className,
}: AnimateOnScrollProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const selectedVariant = variants[variant as keyof typeof variants] || variants.fadeUp

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        ...selectedVariant,
        visible: {
          ...selectedVariant.visible,
          transition: {
            ...(selectedVariant.visible as any).transition,
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
