'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Section, SectionHeader, Button, GlowingDivider, StatItem } from '@/components/ui/Section'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'
import { 
  projectsIntro, 
  featuredProjects, 
  projectCategories, 
  investmentsIntro, 
  investmentFunds,
  projectStats 
} from '@/data/projects'
import { LINKS } from '@/lib/constants'

export default function ProjectsPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })
  
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <main className="min-h-screen bg-surface-900">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Animated background with data visualization motifs */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-surface-900 via-surface-900 to-surface-900" />
          
          {/* Animated chart lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="50%" stopColor="#00e6db" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            {[...Array(5)].map((_, i) => (
              <motion.path
                key={i}
                d={`M 0 ${200 + i * 80} Q ${300 + i * 50} ${150 + Math.sin(i) * 100}, ${600 + i * 30} ${250 + i * 60} T 1200 ${180 + i * 70} T 1800 ${220 + i * 50}`}
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.5 }}
                transition={{ duration: 2, delay: i * 0.2 }}
              />
            ))}
          </svg>
          
          {/* Floating data points */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-fintech-500/40"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
          
          {/* Glowing orb */}
          <motion.div
            className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(0,230,219,0.1) 0%, transparent 60%)',
              filter: 'blur(80px)',
            }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        
        <motion.div 
          className="relative z-10 section-container text-center"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6 text-sm font-mono text-fintech-500 tracking-wider uppercase"
          >
            Projects & Investments
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            {projectsIntro.headline}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-10"
          >
            {projectsIntro.description}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button href={LINKS.projectsApplication} external size="lg">
              Apply for Projects
            </Button>
            <Button href="#investments" variant="secondary" size="lg">
              Investment Program
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <Section className="py-12 md:py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {projectStats.map((stat, index) => (
            <StatItem key={index} value={stat.value} label={stat.label} delay={index * 0.1} />
          ))}
        </motion.div>
      </Section>

      <GlowingDivider />

      {/* Project Categories */}
      <Section>
        <SectionHeader
          eyebrow="Focus Areas"
          title="What We Build"
          description="Our project teams work across a diverse range of fintech domains."
        />
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-wrap justify-center gap-4"
        >
          {projectCategories.map((category, index) => (
            <motion.div
              key={category}
              variants={fadeInUp}
              className="px-6 py-3 rounded-full glass text-white/80 font-medium text-sm hover:bg-fintech-500/10 hover:text-fintech-400 hover:border-fintech-500/30 transition-all duration-300 cursor-default"
            >
              {category}
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Featured Projects */}
      <Section className="bg-surface-800/50">
        <SectionHeader
          eyebrow="Showcase"
          title="Featured Projects"
          description="Explore some of the innovative solutions built by our members."
        />
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="space-y-20"
        >
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={fadeInUp}
              className={`flex flex-col gap-8 items-center ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Project Image */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="relative aspect-video rounded-2xl overflow-hidden glass">
                  {/* Placeholder gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-fintech-500/20 via-surface-800 to-cyber-blue/20" />
                  
                  {/* Winner badge */}
                  {project.winner && (
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-xs font-bold text-surface-900"
                    >
                      🏆 Winner
                    </motion.div>
                  )}
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-fintech-500/0 group-hover:bg-fintech-500/10 transition-colors duration-500" />
                  
                  {/* Decorative elements */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border border-fintech-500/30 flex items-center justify-center">
                      <svg className="w-8 h-8 text-fintech-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Project Info */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="flex items-center gap-4">
                  {project.semester && (
                    <span className="text-sm font-mono text-fintech-500">
                      {project.semester}
                    </span>
                  )}
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {project.title}
                </h3>
                
                <p className="text-white/60 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-surface-700/50 text-xs font-mono text-fintech-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Button href={LINKS.projectsApplication} external>
            Apply for a Project Team
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Button>
        </motion.div>
      </Section>

      <GlowingDivider />

      {/* Investments Section */}
      <Section id="investments">
        <SectionHeader
          eyebrow="Investments"
          title={investmentsIntro.headline}
          description={investmentsIntro.description}
        />
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid md:grid-cols-3 gap-8"
        >
          {investmentFunds.map((fund, index) => (
            <motion.div
              key={fund.id}
              variants={fadeInUp}
              className="group relative"
            >
              <div className="relative p-8 rounded-2xl glass h-full">
                {/* Top accent line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-fintech-500/50 to-transparent" />
                
                {/* Chart icon */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fintech-500/20 to-cyber-blue/20 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-fintech-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3">
                  {fund.name}
                </h3>
                
                <p className="text-white/60 leading-relaxed mb-6">
                  {fund.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {fund.focus.map((area) => (
                    <span
                      key={area}
                      className="px-2 py-1 rounded text-xs font-mono text-fintech-400 bg-fintech-500/10"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Button href={LINKS.investmentsApplication} external size="lg">
            Apply for Investment Program
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Button>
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
          {/* Background pattern */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-fintech-500/10 via-transparent to-cyber-blue/10" />
            <svg className="absolute inset-0 w-full h-full opacity-10">
              {[...Array(10)].map((_, i) => (
                <line
                  key={i}
                  x1={`${i * 10}%`}
                  y1="0"
                  x2={`${i * 10 + 50}%`}
                  y2="100%"
                  stroke="#00e6db"
                  strokeWidth="1"
                />
              ))}
            </svg>
          </div>
          
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Start Building Today
            </h2>
            <p className="max-w-xl mx-auto text-lg text-white/60 mb-8">
              Join a project team and gain hands-on experience building real-world fintech solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href={LINKS.projectsApplication} external size="lg">
                Apply Now
              </Button>
              <Button href="/join" variant="secondary" size="lg">
                Become a Member
              </Button>
            </div>
          </div>
        </motion.div>
      </Section>
    </main>
  )
}
