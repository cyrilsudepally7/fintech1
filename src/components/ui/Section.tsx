'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
}

export function Section({ children, className = '', id }: SectionProps) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="section-container">
        {children}
      </div>
    </section>
  )
}

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({ 
  eyebrow, 
  title, 
  description, 
  align = 'center',
  className = '' 
}: SectionHeaderProps) {
  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={`mb-16 ${align === 'center' ? 'text-center max-w-3xl mx-auto' : ''} ${className}`}
    >
      {eyebrow && (
        <motion.span 
          variants={fadeInUp}
          className="inline-block mb-4 text-sm font-mono text-fintech-500 tracking-wider uppercase"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2 
        variants={fadeInUp}
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p 
          variants={fadeInUp}
          className="text-lg text-white/60 leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}

interface GlowingDividerProps {
  className?: string
}

export function GlowingDivider({ className = '' }: GlowingDividerProps) {
  return (
    <div className={`relative h-px ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-fintech-500/50 to-transparent" />
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-fintech-500 to-transparent origin-left"
      />
    </div>
  )
}

interface StatItemProps {
  value: string
  label: string
  delay?: number
}

export function StatItem({ value, label, delay = 0 }: StatItemProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
        {value}
      </div>
      <div className="text-sm text-white/60 font-mono uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  )
}

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  external?: boolean
  onClick?: () => void
}

export function Button({ 
  children, 
  href, 
  variant = 'primary', 
  size = 'md',
  className = '',
  external = false,
  onClick
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300'
  
  const variants = {
    primary: 'text-white bg-fintech-gradient hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]',
    secondary: 'text-white glass hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98]',
    ghost: 'text-white/70 hover:text-white hover:bg-white/5'
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }
  
  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`
  
  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={combinedClassName}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    )
  }
  
  return (
    <motion.button
      onClick={onClick}
      className={combinedClassName}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  )
}

interface MarqueeProps {
  children: ReactNode
  direction?: 'left' | 'right'
  speed?: 'slow' | 'normal' | 'fast'
  className?: string
}

export function Marquee({ 
  children, 
  direction = 'left', 
  speed = 'normal',
  className = ''
}: MarqueeProps) {
  const speeds = {
    slow: '60s',
    normal: '30s',
    fast: '15s'
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div 
        className="flex gap-8 whitespace-nowrap"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%']
        }}
        transition={{
          duration: parseInt(speeds[speed]),
          repeat: Infinity,
          ease: 'linear'
        }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  )
}
