'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Section, SectionHeader, Button, GlowingDivider, StatItem } from '@/components/ui/Section'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'
import { 
  competitionsIntro, 
  competitionTypes, 
  pastCompetitions,
  preparationSupport,
  achievements 
} from '@/data/competitions'
import { LINKS } from '@/lib/constants'

// Competition type icons
const CompetitionIcons = {
  trading: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  hackathons: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  'case-studies': (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
}

export default function CompetitionsPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })
  
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <main className="min-h-screen bg-surface-900">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-surface-900 via-surface-900 to-surface-900" />
          
          {/* Trophy/medal visual elements */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1.5 }}
          >
            <svg width="400" height="400" viewBox="0 0 100 100" className="text-fintech-500">
              <motion.path
                d="M50 10 L60 35 L85 40 L65 55 L70 80 L50 70 L30 80 L35 55 L15 40 L40 35 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, ease: 'easeInOut' }}
              />
              <motion.path
                d="M50 20 L57 38 L77 42 L62 52 L66 72 L50 64 L34 72 L38 52 L23 42 L43 38 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, delay: 0.5, ease: 'easeInOut' }}
              />
            </svg>
          </motion.div>
          
          {/* Floating particles */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-fintech-500/30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
          
          {/* Gradient orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 60%)',
              filter: 'blur(60px)',
            }}
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(0,230,219,0.1) 0%, transparent 60%)',
              filter: 'blur(60px)',
            }}
            animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        
        <motion.div 
          className="relative z-10 section-container text-center"
          style={{ opacity: heroOpacity }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6 text-sm font-mono text-fintech-500 tracking-wider uppercase"
          >
            Competitions
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            {competitionsIntro.headline}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-10"
          >
            {competitionsIntro.description}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button href="/join" size="lg">
              Join to Compete
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Achievements Stats */}
      <Section className="py-12 md:py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {achievements.map((achievement, index) => (
            <StatItem 
              key={index} 
              value={achievement.stat} 
              label={achievement.label} 
              delay={index * 0.1} 
            />
          ))}
        </motion.div>
      </Section>

      <GlowingDivider />

      {/* Competition Types */}
      <Section>
        <SectionHeader
          eyebrow="Categories"
          title="Competition Types"
          description="We participate in a variety of competitions to challenge and develop our members."
        />
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="space-y-8"
        >
          {competitionTypes.map((type, index) => (
            <motion.div
              key={type.id}
              variants={fadeInUp}
              className={`flex flex-col gap-8 items-center ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Icon Section */}
              <div className="w-full lg:w-1/3 flex justify-center">
                <motion.div
                  className="relative w-40 h-40 rounded-2xl glass flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Animated border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0,230,219,0.3), transparent, rgba(139,92,246,0.3))',
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  />
                  <div className="absolute inset-[1px] rounded-2xl bg-surface-800 flex items-center justify-center">
                    <div className="text-fintech-400">
                      {CompetitionIcons[type.id as keyof typeof CompetitionIcons]}
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Content Section */}
              <div className="w-full lg:w-2/3 p-8 rounded-2xl glass">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {type.title}
                </h3>
                
                <p className="text-white/60 leading-relaxed mb-6">
                  {type.description}
                </p>
                
                <div className="flex flex-wrap gap-3">
                  {type.examples.map((example, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-full bg-surface-700/50 text-sm text-white/80"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Past Competitions Timeline */}
      <Section className="bg-surface-800/50">
        <SectionHeader
          eyebrow="Track Record"
          title="Competition History"
          description="A selection of competitions our members have participated in."
        />
        
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-fintech-500 via-fintech-500/50 to-transparent" />
          
          {pastCompetitions.map((competition, index) => (
            <motion.div
              key={competition.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative flex items-start gap-8 mb-12 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-fintech-500 ring-4 ring-surface-800" />
              
              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <div className="p-6 rounded-2xl glass">
                  <div className="inline-flex items-center gap-2 mb-3">
                    {competition.external ? (
                      <span className="px-2 py-0.5 rounded text-xs font-mono text-cyber-blue bg-cyber-blue/10">
                        EXTERNAL
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-xs font-mono text-fintech-400 bg-fintech-500/10">
                        INTERNAL
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-xs font-mono text-white/50 bg-surface-700">
                      {competition.type.toUpperCase()}
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {competition.name}
                  </h4>
                  
                  <p className="text-sm text-white/60">
                    {competition.description}
                  </p>
                </div>
              </div>
              
              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Preparation Support */}
      <Section>
        <SectionHeader
          eyebrow="How We Help"
          title="Preparation & Support"
          description="We provide comprehensive support to help our members succeed in competitions."
        />
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {preparationSupport.map((support, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group relative"
            >
              <div className="relative p-8 rounded-2xl glass h-full hover:bg-white/[0.06] transition-all duration-300">
                {/* Number indicator */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-fintech-500/10 flex items-center justify-center">
                  <span className="text-sm font-mono text-fintech-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3 pr-10">
                  {support.title}
                </h3>
                
                <p className="text-white/60 leading-relaxed">
                  {support.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-surface-800/50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative text-center py-16 px-8 rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/10 via-fintech-500/10 to-cyber-blue/10" />
          <div className="absolute inset-0 glass" />
          
          {/* Trophy decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5">
            <svg width="300" height="300" viewBox="0 0 24 24" fill="currentColor" className="text-fintech-500">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Compete?
            </h2>
            <p className="max-w-xl mx-auto text-lg text-white/60 mb-8">
              Join UTD FinTech to access competition prep resources, team formation, and mentorship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/join" size="lg">
                Join FinTech
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Contact Us
              </Button>
            </div>
          </div>
        </motion.div>
      </Section>
    </main>
  )
}
