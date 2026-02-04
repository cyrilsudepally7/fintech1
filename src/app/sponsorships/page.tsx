'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Section, SectionHeader, Button, GlowingDivider, StatItem } from '@/components/ui/Section'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'
import { 
  sponsorshipIntro, 
  audienceStats, 
  sponsorTiers, 
  currentSponsors,
  partnerBenefits 
} from '@/data/sponsorships'
import { LINKS } from '@/lib/constants'

export default function SponsorshipsPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })
  
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  const emailSubject = encodeURIComponent('UTD FinTech Sponsorship Inquiry')
  const emailBody = encodeURIComponent('Hello UTD FinTech Team,\n\nI am interested in learning more about sponsorship opportunities.\n\nBest regards,')
  const mailtoLink = `mailto:${LINKS.email}?subject=${emailSubject}&body=${emailBody}`

  return (
    <main className="min-h-screen bg-surface-900">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-fintech-500/5 via-surface-900 to-surface-900" />
          
          {/* Network visualization */}
          <svg className="absolute inset-0 w-full h-full opacity-30">
            <defs>
              <radialGradient id="nodeGradient">
                <stop offset="0%" stopColor="#00e6db" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>
            {/* Connecting lines */}
            {[...Array(15)].map((_, i) => (
              <motion.line
                key={`line-${i}`}
                x1={`${20 + Math.random() * 60}%`}
                y1={`${20 + Math.random() * 60}%`}
                x2={`${20 + Math.random() * 60}%`}
                y2={`${20 + Math.random() * 60}%`}
                stroke="#00e6db"
                strokeWidth="0.5"
                strokeOpacity="0.3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: i * 0.1 }}
              />
            ))}
            {/* Nodes */}
            {[...Array(12)].map((_, i) => (
              <motion.circle
                key={`node-${i}`}
                cx={`${15 + Math.random() * 70}%`}
                cy={`${15 + Math.random() * 70}%`}
                r="3"
                fill="url(#nodeGradient)"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.6, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              />
            ))}
          </svg>
          
          {/* Large gradient orb */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(0,230,219,0.08) 0%, transparent 50%)',
              filter: 'blur(100px)',
            }}
            animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        
        <motion.div 
          className="relative z-10 section-container text-center"
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6 text-sm font-mono text-fintech-500 tracking-wider uppercase"
          >
            Sponsorships
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            {sponsorshipIntro.headline}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-10"
          >
            {sponsorshipIntro.description}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button href={mailtoLink} size="lg">
              Request Information
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Audience Stats */}
      <Section className="py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {audienceStats.map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                {stat.metric}
              </div>
              <div className="text-lg font-medium text-white mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-white/50">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <GlowingDivider />

      {/* Why Partner Section */}
      <Section>
        <SectionHeader
          eyebrow="Value Proposition"
          title="Why Partner With Us"
          description="Connect with the next generation of fintech leaders and build your talent pipeline."
        />
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {partnerBenefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="relative p-6 rounded-2xl glass group hover:bg-white/[0.06] transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-fintech-500/50 via-transparent to-transparent" />
              
              <div className="w-10 h-10 rounded-lg bg-fintech-500/10 flex items-center justify-center mb-4 group-hover:bg-fintech-500/20 transition-colors">
                <span className="text-xl text-fintech-400">{index + 1}</span>
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">
                {benefit.title}
              </h3>
              
              <p className="text-sm text-white/60 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Sponsorship Tiers */}
      <Section className="bg-surface-800/50">
        <SectionHeader
          eyebrow="Partnership Tiers"
          title="Choose Your Level"
          description="Select the partnership tier that best aligns with your recruitment and brand goals."
        />
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid lg:grid-cols-4 gap-6"
        >
          {sponsorTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              variants={fadeInUp}
              className={`relative rounded-2xl overflow-hidden ${
                tier.highlighted ? 'lg:-mt-4 lg:mb-4' : ''
              }`}
            >
              {/* Highlight border */}
              {tier.highlighted && (
                <div className="absolute inset-0 p-px bg-gradient-to-b from-fintech-500 via-fintech-500/50 to-transparent rounded-2xl">
                  <div className="w-full h-full bg-surface-800 rounded-2xl" />
                </div>
              )}
              
              <div className={`relative p-8 h-full ${tier.highlighted ? 'bg-surface-800' : 'glass'}`}>
                {/* Featured badge */}
                {tier.highlighted && (
                  <div className="absolute -top-px left-1/2 -translate-x-1/2">
                    <div className="px-4 py-1 bg-fintech-500 text-surface-900 text-xs font-bold rounded-b-lg">
                      MOST POPULAR
                    </div>
                  </div>
                )}
                
                <div className={`mb-6 ${tier.highlighted ? 'pt-4' : ''}`}>
                  <h3 className={`text-2xl font-bold mb-2 ${
                    tier.highlighted ? 'text-fintech-400' : 'text-white'
                  }`}>
                    {tier.name}
                  </h3>
                  <p className="text-sm text-white/60">
                    {tier.description}
                  </p>
                </div>
                
                <div className="mb-6">
                  <span className="text-3xl font-bold text-white">
                    {tier.price}
                  </span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                      <svg className="w-5 h-5 text-fintech-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  href={mailtoLink} 
                  variant={tier.highlighted ? 'primary' : 'secondary'}
                  className="w-full"
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Current Partners */}
      {currentSponsors.length > 0 && (
        <Section>
          <SectionHeader
            eyebrow="Our Partners"
            title="Companies We Work With"
            description="Join these industry leaders in supporting the next generation of fintech talent."
          />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center items-center gap-12"
          >
            {currentSponsors.map((sponsor, index) => (
              <motion.div
                key={sponsor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative w-32 h-16 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity duration-300"
              >
                {/* Placeholder logo */}
                <div className="w-full h-full rounded-lg glass flex items-center justify-center">
                  <span className="text-white/30 text-xs font-mono">
                    {sponsor.tier.toUpperCase()}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <p className="text-center text-sm text-white/40 mt-8">
            Placeholder logos - replace with actual sponsor logos
          </p>
        </Section>
      )}

      {/* Contact CTA */}
      <Section className="bg-surface-800/50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative text-center py-16 px-8 rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-fintech-500/10 via-cyber-purple/10 to-cyber-blue/10" />
          <div className="absolute inset-0 glass" />
          
          {/* Content */}
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Partner?
            </h2>
            <p className="max-w-xl mx-auto text-lg text-white/60 mb-4">
              Get in touch to learn more about sponsorship opportunities and how we can work together.
            </p>
            <p className="text-fintech-400 font-mono mb-8">
              {LINKS.email}
            </p>
            <Button href={mailtoLink} size="lg">
              Request Sponsorship Info
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </Button>
          </div>
        </motion.div>
      </Section>
    </main>
  )
}
