'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { fadeInUp, staggerContainer, heroTextVariants } from '@/lib/animations'
import { Button, Section, SectionHeader, GlowingDivider } from '@/components/ui/Section'
import { stats } from '@/data/about'

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: backgroundY }}
        >
          <Image
            src="/hero-bg.jpg"
            alt=""
            fill
            className="object-cover"
            priority
            quality={90}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-surface-900/70 via-surface-900/60 to-surface-900" />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-fintech-500/10 via-transparent to-cyber-blue/10" />
        </motion.div>

        {/* Animated grid pattern */}
        <div className="absolute inset-0 grid-bg opacity-20" />
        
        {/* Floating elements */}
        <motion.div
          className="absolute top-1/4 left-10 w-64 h-64 bg-fintech-500/10 rounded-full blur-3xl"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyber-blue/10 rounded-full blur-3xl"
          animate={{
            y: [0, 20, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Hero Content */}
        <motion.div 
          style={{ opacity }}
          className="relative z-10 section-container text-center pt-24"
        >
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto"
          >
            {/* Eyebrow */}
            <motion.div 
              variants={heroTextVariants}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 text-xs font-mono text-fintech-400 tracking-wider uppercase glass rounded-full">
                University of Texas at Dallas
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1 
              variants={heroTextVariants}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6"
            >
              <span className="block">FinTech</span>
              <span className="block text-gradient">at UTD</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={heroTextVariants}
              className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              UT Dallas FinTech is a student-led organization dedicated to helping students 
              gain practical experience at the intersection of finance and technology.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={heroTextVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button href="/sponsorships" size="lg">
                Partner With Us
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
              <Button href="#about" variant="secondary" size="lg">
                Learn More
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator - at bottom center of section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ height: ['20%', '60%', '20%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 bg-fintech-500 rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* About Preview Section */}
      <Section id="about" className="relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-fintech-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber-blue/5 rounded-full blur-3xl" />
        </div>

        <div className="relative">
          <SectionHeader
            eyebrow="About Us"
            title="Bridging Finance & Technology"
            description="We empower students to explore, understand, and build the future of finance through hands-on projects, industry connections, and collaborative learning."
          />

          {/* Stats */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                custom={i}
                className="relative text-center p-6 glass rounded-2xl group hover:bg-white/[0.06] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-fintech-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="relative">
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/60 font-mono">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <Link 
              href="/about"
              className="inline-flex items-center gap-2 text-fintech-500 hover:text-fintech-400 font-medium transition-colors group"
            >
              Learn more about us
              <svg 
                className="w-5 h-5 group-hover:translate-x-1 transition-transform" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </Section>

      <GlowingDivider className="mx-auto max-w-4xl" />
    </>
  )
}
