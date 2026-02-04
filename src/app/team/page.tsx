'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Section, SectionHeader } from '@/components/ui/Section'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { teamData, TeamMember } from '@/data/team'

function TeamMemberCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      className="group relative"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4">
        {/* Gradient border effect on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-fintech-500/50 to-cyber-blue/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm scale-105" />
        
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-surface-700">
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Info */}
      <div className="space-y-1">
        <h3 className="text-xl font-semibold text-white group-hover:text-fintech-500 transition-colors">
          {member.name}
        </h3>
        <p className="text-fintech-500 font-medium text-sm">
          {member.role}
        </p>
        {member.major && (
          <p className="text-white/50 text-sm font-mono">
            {member.major}
          </p>
        )}
      </div>

      {/* Hover contact button - optional */}
      {member.linkedin && (
        <motion.a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-20 left-0 right-0 flex justify-center"
        >
          <span className="px-4 py-2 text-sm font-medium text-surface-900 bg-fintech-gradient rounded-full">
            Connect
          </span>
        </motion.a>
      )}
    </motion.div>
  )
}

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-fintech-500/10 to-transparent" />
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-gradient-radial from-cyber-blue/10 to-transparent" />
        </div>

        <div className="section-container relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block mb-4 text-sm font-mono text-fintech-500 tracking-wider uppercase">
              Our Team
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Meet the
              <span className="text-gradient block">Leaders</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed">
              A dedicated team of students passionate about bridging the gap between 
              finance and technology. Get to know the people driving UTD FinTech forward.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Sections */}
      {teamData.map((section, sectionIndex) => (
        <Section key={section.title} className={sectionIndex === 0 ? 'pt-0' : ''}>
          <SectionHeader
            title={section.title}
            align="left"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
          >
            {section.members.map((member, index) => (
              <TeamMemberCard key={member.id} member={member} index={index} />
            ))}
          </motion.div>
        </Section>
      ))}

      {/* Join the Team CTA */}
      <Section className="relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-fintech-500/5 via-transparent to-cyber-blue/5" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Want to Join Our Team?
          </h2>
          <p className="text-white/60 mb-8">
            We&apos;re always looking for passionate individuals to help lead and grow UTD FinTech. 
            Join our organization and get involved.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScJXAtaQO5xqnQUDoklZHI0dQENjLvljTdVhVEdWFf_hycRdw/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-medium text-surface-900 bg-fintech-gradient rounded-full hover:shadow-glow transition-all duration-300 hover:scale-[1.02]"
          >
            Apply to Join
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </Section>
    </>
  )
}
