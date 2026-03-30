'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { 
  Home as HomeIcon, User, FolderOpen, Mail, Github, Youtube, 
  Code, Gamepad2, Zap, ChevronDown, ExternalLink,
  Menu, X, Send, Terminal, Cpu, Layers, Sparkles,
  MousePointerClick, Timer, ArrowUp
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'

// Navigation Component
function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'portfolio', 'contact']
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'portfolio', label: 'Portfolio', icon: FolderOpen },
    { id: 'contact', label: 'Contact', icon: Mail },
  ]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-md border-b border-[#39FF14]/20' 
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection('home')}
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#39FF14] to-[#00CC00] flex items-center justify-center neon-glow">
              <Terminal className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl sm:text-2xl font-bold neon-text-subtle">Foreman</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'text-[#39FF14]' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="font-medium">{item.label}</span>
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-[#39FF14]/10 border border-[#39FF14]/30 rounded-lg"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg border border-[#39FF14]/30 text-[#39FF14]"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-all ${
                      activeSection === item.id 
                        ? 'bg-[#39FF14]/10 text-[#39FF14] border border-[#39FF14]/30' 
                        : 'text-gray-400 hover:bg-white/5'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}

// Hero Section
function HeroSection() {
  const [displayText, setDisplayText] = useState('')
  const fullText = "A Roblox Developer specializing in gameplay systems and scripting"
  const [cursorVisible, setCursorVisible] = useState(true)

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, 50)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setCursorVisible(prev => !prev)
    }, 530)
    return () => clearInterval(cursorTimer)
  }, [])

  const skillTags = [
    { label: 'Lua Scripting', icon: Code },
    { label: 'Game Development', icon: Gamepad2 },
    { label: 'System Design', icon: Layers },
  ]

  // Pre-defined particle positions to avoid hydration mismatch
  const particlePositions = [
    { x: 10, y: 20 }, { x: 25, y: 45 }, { x: 40, y: 15 }, { x: 55, y: 70 }, { x: 70, y: 35 },
    { x: 85, y: 55 }, { x: 15, y: 80 }, { x: 30, y: 10 }, { x: 45, y: 60 }, { x: 60, y: 25 },
    { x: 75, y: 85 }, { x: 90, y: 40 }, { x: 5, y: 50 }, { x: 20, y: 75 }, { x: 35, y: 30 },
    { x: 50, y: 90 }, { x: 65, y: 5 }, { x: 80, y: 65 }, { x: 95, y: 20 }, { x: 12, y: 55 },
  ]
  const particleDelays = [0, 0.3, 0.6, 0.9, 1.2, 0.2, 0.5, 0.8, 1.1, 0.4, 0.7, 1.0, 0.1, 0.4, 0.7, 1.3, 0.2, 0.5, 0.8, 1.1]
  const particleDurations = [3, 3.5, 4, 3.2, 4.5, 3.8, 3.3, 4.2, 3.7, 4, 3.5, 3.9, 4.1, 3.4, 3.6, 4.3, 3.1, 3.8, 4.4, 3.2]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center gradient-bg grid-pattern overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {particlePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#39FF14] rounded-full opacity-30"
            initial={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
            }}
            animate={{
              y: [0, -20, 20, -20],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: particleDurations[i],
              repeat: Infinity,
              delay: particleDelays[i],
            }}
          />
        ))}
      </div>

      {/* Glowing Orb */}
      <motion.div
        className="absolute right-1/4 top-1/2 -translate-y-1/2 w-64 h-64 sm:w-96 sm:h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, #39FF14 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <span className="text-[#39FF14] text-lg font-medium">Welcome to my portfolio</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
            >
              Hi, I'm{' '}
              <span className="animate-text-shimmer">Foreman</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-gray-400 text-lg sm:text-xl mb-8 h-16"
            >
              {displayText}
              <span className={`inline-block w-0.5 h-5 bg-[#39FF14] ml-1 align-middle ${cursorVisible ? 'opacity-100' : 'opacity-0'}`} />
            </motion.p>

            {/* Skill Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            >
              {skillTags.map((tag, index) => (
                <motion.div
                  key={tag.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(57, 255, 20, 0.3)' }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a] border border-[#39FF14]/30 text-white cursor-default"
                >
                  <tag.icon className="w-4 h-4 text-[#39FF14]" />
                  <span>{tag.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-neon px-6 py-3 rounded-lg bg-gradient-to-r from-[#39FF14] to-[#00CC00] text-black font-semibold flex items-center gap-2"
              >
                <FolderOpen className="w-5 h-5" />
                View My Work
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(57, 255, 20, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-lg border-2 border-[#39FF14] text-[#39FF14] font-semibold flex items-center gap-2 hover:bg-[#39FF14]/10 transition-colors"
              >
                <Mail className="w-5 h-5" />
                Get In Touch
              </motion.button>
            </motion.div>
          </div>

          {/* Right Content - Code Block */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="code-block p-6 relative group">
              {/* Window Controls */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500 group-hover:shadow-[0_0_10px_#ff5f56] transition-shadow" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 group-hover:shadow-[0_0_10px_#ffbd2e] transition-shadow" />
                <div className="w-3 h-3 rounded-full bg-green-500 group-hover:shadow-[0_0_10px_#27c93f] transition-shadow" />
                <span className="ml-4 text-gray-500 text-sm">Roblox Studio</span>
              </div>
              
              {/* Code Content */}
              <pre className="text-sm sm:text-base overflow-x-auto">
                <code>
                  <span className="text-purple-400">local</span>{' '}
                  <span className="text-[#39FF14]">ForemanService</span>{' '}
                  <span className="text-white">=</span>{'\n'}
                  {'  '}<span className="text-yellow-400">{}</span> <span className="text-gray-500">-- Init service</span>{'\n\n'}
                  <span className="text-purple-400">function</span>{' '}
                  <span className="text-[#39FF14]">ForemanService</span>
                  <span className="text-white">:</span>
                  <span className="text-blue-400">Start</span>
                  <span className="text-white">()</span>{'\n'}
                  {'  '}
                  <span className="text-purple-400">print</span>
                  <span className="text-white">(</span>
                  <span className="text-orange-400">&quot;Initializing systems...&quot;</span>
                  <span className="text-white">)</span>{'\n'}
                  {'  '}<span className="text-gray-500">-- Build amazing games</span>{'\n'}
                  {'  '}<span className="text-purple-400">return</span>{' '}
                  <span className="text-[#39FF14]">self</span>{'\n'}
                  <span className="text-purple-400">end</span>{'\n\n'}
                  <span className="text-purple-400">return</span>{' '}
                  <span className="text-[#39FF14]">ForemanService</span>
                </code>
              </pre>

              {/* Glow effect on hover */}
              <motion.div
                className="absolute -inset-px rounded-lg border border-[#39FF14]/0 group-hover:border-[#39FF14]/50 transition-all duration-500 pointer-events-none"
                style={{ boxShadow: '0 0 30px rgba(57, 255, 20, 0.1)' }}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-gray-500 cursor-pointer hover:text-[#39FF14] transition-colors"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// About Section
function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { value: 'N/A', label: 'Projects Completed', icon: FolderOpen },
    { value: '7+', label: 'Years Experience', icon: Zap },
    { value: '24/7', label: 'Available', icon: Timer },
  ]

  return (
    <section id="about" className="relative py-20 sm:py-32 gradient-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="neon-text-subtle">About</span> Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#39FF14] to-transparent mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6 text-gray-400 text-lg">
              <p>
                Hey there! I'm <span className="text-[#39FF14] font-semibold">Foreman</span>, a passionate Roblox developer 
                with <span className="text-[#39FF14]">7+ years of experience</span> creating smooth gameplay systems and 
                intuitive game mechanics.
              </p>
              <p>
                I specialize in <span className="text-[#39FF14]">Lua scripting</span>, building modular systems, 
                and crafting engaging player experiences. My goal is to create games that feel 
                responsive, polished, and most importantly - fun to play!
              </p>
              <p>
                Whether it's a movement system with precise controls or an incremental game 
                framework with satisfying progression, I love tackling technical challenges 
                and bringing creative visions to life.
              </p>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
              {/* Rotating Border */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-dashed border-[#39FF14]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              
              {/* Inner Content */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#39FF14]/20 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-center"
                >
                  <Terminal className="w-16 h-16 sm:w-20 sm:h-20 text-[#39FF14] mx-auto mb-2" />
                  <span className="text-[#39FF14] font-mono text-sm">&lt;/&gt;</span>
                </motion.div>
              </div>

              {/* Floating Icons */}
              {[Code, Cpu, Layers, Sparkles].map((Icon, index) => (
                <motion.div
                  key={index}
                  className="absolute w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#39FF14]/30 flex items-center justify-center"
                  style={{
                    top: `${50 + 40 * Math.sin((index * Math.PI) / 2)}%`,
                    left: `${50 + 40 * Math.cos((index * Math.PI) / 2)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  animate={{
                    y: [0, -10, 0],
                    boxShadow: [
                      '0 0 0 rgba(57, 255, 20, 0)',
                      '0 0 20px rgba(57, 255, 20, 0.3)',
                      '0 0 0 rgba(57, 255, 20, 0)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    delay: index * 0.3,
                    repeat: Infinity,
                  }}
                >
                  <Icon className="w-5 h-5 text-[#39FF14]" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="interactive-card p-6 rounded-xl bg-[#111] text-center"
            >
              <stat.icon className="w-8 h-8 text-[#39FF14] mx-auto mb-4" />
              <div className="text-3xl sm:text-4xl font-bold text-[#39FF14] mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Skills Section
function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [animatedSkills, setAnimatedSkills] = useState<string[]>([])

  const skills = [
    { name: 'Lua Scripting', level: 95, icon: Code, color: '#39FF14' },
    { name: 'Game Development', level: 90, icon: Gamepad2, color: '#FF6B35' },
    { name: 'System Design', level: 89, icon: Layers, color: '#00D4FF' },
    { name: 'UI Development', level: 78, icon: Sparkles, color: '#FF3366' },
    { name: 'Module Architecture', level: 85, icon: Cpu, color: '#FFD700' },
  ]

  useEffect(() => {
    if (isInView) {
      skills.forEach((skill, index) => {
        setTimeout(() => {
          setAnimatedSkills(prev => [...prev, skill.name])
        }, index * 200)
      })
    }
  }, [isInView])

  return (
    <section id="skills" className="relative py-20 sm:py-32 gradient-bg grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Technical <span className="neon-text-subtle">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#39FF14] to-transparent mx-auto" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="interactive-card p-6 rounded-xl bg-[#111]"
            >
              <div className="flex items-center gap-4 mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${skill.color}20`, border: `1px solid ${skill.color}40` }}
                >
                  <skill.icon className="w-6 h-6" style={{ color: skill.color }} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-lg">{skill.name}</h3>
                  <span className="text-sm text-gray-500">{skill.level}%</span>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 h-full rounded-full"
                  style={{ backgroundColor: skill.color }}
                  initial={{ width: 0 }}
                  animate={animatedSkills.includes(skill.name) ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
                {/* Glow effect */}
                {animatedSkills.includes(skill.name) && (
                  <motion.div
                    className="absolute top-0 left-0 h-full rounded-full"
                    style={{ 
                      backgroundColor: skill.color,
                      filter: 'blur(4px)',
                      opacity: 0.5,
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Portfolio Section
function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeFilter, setActiveFilter] = useState('All')

  const projects = [
    {
      id: 1,
      title: 'Basic Movement System',
      description: 'A simple and responsive movement system featuring walking, sprinting, rolling, and double jump.',
      image: '/movement-system.png',
      tags: ['Scripting', 'System'],
      category: 'Systems',
      demoUrl: 'https://www.youtube.com/watch?v=9V9rMMcEzmw',
    },
    {
      id: 2,
      title: 'Incremental Framework',
      description: 'A simple incremental game demo showcasing a basic clicker system with upgrades and progression.',
      image: '/incremental-framework.png',
      tags: ['Scripting', 'Framework'],
      category: 'Frameworks',
      demoUrl: 'https://www.youtube.com/watch?v=9V9rMMcEzmw',
    },
  ]

  const filters = ['All', 'Systems', 'Frameworks']

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="portfolio" className="relative py-20 sm:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="neon-text-subtle">Portfolio</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#39FF14] to-transparent mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of my Roblox scripting projects and game development work
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-[#39FF14] text-black'
                  : 'bg-[#1a1a1a] text-gray-400 hover:text-white border border-[#39FF14]/20'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="interactive-card group rounded-xl overflow-hidden bg-[#111]"
              >
                {/* Project Image */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/30">
                      {project.category}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#39FF14] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-sm rounded-full bg-[#1a1a1a] text-gray-400 border border-[#39FF14]/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Demo Button */}
                  <motion.a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-gradient-to-r from-[#39FF14] to-[#00CC00] text-black font-semibold hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] transition-shadow"
                  >
                    <MousePointerClick className="w-5 h-5" />
                    Live Demo
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Placeholder for more projects */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-lg">
            More projects coming soon...
          </p>
        </motion.div>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const socialLinks = [
    { 
      name: 'Email', 
      value: 'theofficialforeman1@gmail.com',
      icon: Mail, 
      href: 'mailto:theofficialforeman1@gmail.com',
      color: '#00D4FF'
    },
    { 
      name: 'YouTube', 
      value: '@TheOfficialForeman',
      icon: Youtube, 
      href: 'https://www.youtube.com/@TheOfficialForeman',
      color: '#FF0000'
    },
    { 
      name: 'GitHub', 
      value: 'theofficialforeman',
      icon: Github, 
      href: 'https://github.com/theofficialforeman',
      color: '#e0e0e0'
    },
    { 
      name: 'Roblox', 
      value: 'Foreman',
      icon: Gamepad2, 
      href: 'https://www.roblox.com/users/9261826205/profile',
      color: '#0066FF'
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setFormState({ name: '', email: '', subject: '', message: '' })
    alert('Message sent! (Demo mode)')
  }

  return (
    <section id="contact" className="relative py-20 sm:py-32 gradient-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Get In <span className="neon-text-subtle">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#39FF14] to-transparent mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to work together? Let's discuss your next Roblox project!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="interactive-card flex items-center gap-4 p-4 rounded-xl bg-[#111] group cursor-pointer"
              >
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center transition-shadow group-hover:shadow-lg"
                  style={{ 
                    backgroundColor: `${link.color}20`,
                    border: `1px solid ${link.color}40`,
                  }}
                >
                  <link.icon className="w-6 h-6" style={{ color: link.color }} />
                </div>
                <div className="flex-1">
                  <div className="text-white font-medium">{link.name}</div>
                  <div className="text-gray-400 text-sm">{link.value}</div>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-[#39FF14] transition-colors" />
              </motion.a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                  <Input
                    value={formState.name}
                    onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                    className="bg-[#1a1a1a] border-[#39FF14]/20 focus:border-[#39FF14] focus:ring-[#39FF14]/20"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                  <Input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                    className="bg-[#1a1a1a] border-[#39FF14]/20 focus:border-[#39FF14] focus:ring-[#39FF14]/20"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                <Input
                  value={formState.subject}
                  onChange={(e) => setFormState(prev => ({ ...prev, subject: e.target.value }))}
                  className="bg-[#1a1a1a] border-[#39FF14]/20 focus:border-[#39FF14] focus:ring-[#39FF14]/20"
                  placeholder="Project inquiry"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <Textarea
                  value={formState.message}
                  onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                  className="bg-[#1a1a1a] border-[#39FF14]/20 focus:border-[#39FF14] focus:ring-[#39FF14]/20 min-h-[150px]"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-neon w-full py-3 rounded-lg bg-gradient-to-r from-[#39FF14] to-[#00CC00] text-black font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-black border-t border-[#39FF14]/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#39FF14] to-[#00CC00] flex items-center justify-center">
                <Terminal className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold neon-text-subtle">Foreman</span>
            </div>
            <p className="text-gray-400">
              Roblox Developer & Lua Scripter creating amazing gaming experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Skills', 'Portfolio', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-400 hover:text-[#39FF14] transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Lua Scripting</li>
              <li>Game Systems</li>
              <li>Module Architecture</li>
              <li>UI Development</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[#39FF14]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            &copy; 2025 Foreman. Made with{' '}
            <span className="text-[#39FF14]">❤</span> for the Roblox community.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/theofficialforeman"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#39FF14] transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.youtube.com/@TheOfficialForeman"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="mailto:theofficialforeman1@gmail.com"
              className="text-gray-400 hover:text-[#39FF14] transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-[#39FF14] text-black flex items-center justify-center shadow-lg z-50"
            style={{ boxShadow: '0 0 20px rgba(57, 255, 20, 0.5)' }}
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  )
}

// Floating Action Button
function FloatingContactButton() {
  return (
    <motion.a
      href="mailto:theofficialforeman1@gmail.com"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-[#39FF14] to-[#00CC00] flex items-center justify-center z-40 md:hidden"
      style={{ boxShadow: '0 0 30px rgba(57, 255, 20, 0.4)' }}
    >
      <Mail className="w-6 h-6 text-black" />
    </motion.a>
  )
}

// Main Page Component
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <PortfolioSection />
      <ContactSection />
      <Footer />
      <FloatingContactButton />
    </main>
  )
}
