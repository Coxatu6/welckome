'use client'

import { siteContent } from '@/content/site-content'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Github } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 pb-32 px-4 overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full filter blur-3xl animate-pulse-slow animation-delay-2000" />
      </div>

      <div className="max-w-7xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-300 border border-purple-500/20 mb-8"
        >
          <span className="w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse" />
          {siteContent.hero.badge}
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
        >
          <span className="text-white">{siteContent.hero.title}</span>
          <br />
          <span className="gradient-text">{siteContent.hero.titleHighlight}</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12"
        >
          {siteContent.hero.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href={siteContent.hero.cta.primary.href}
            className="group inline-flex items-center px-8 py-3 text-base font-medium text-white bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl glow"
          >
            {siteContent.hero.cta.primary.label}
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            href={siteContent.hero.cta.secondary.href}
            className="inline-flex items-center px-8 py-3 text-base font-medium text-white border border-white/20 rounded-lg hover:bg-white/10 transition-all duration-200"
          >
            <Github className="mr-2 w-4 h-4" />
            {siteContent.hero.cta.secondary.label}
          </Link>
        </motion.div>

        {/* Visual element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-20 relative"
        >
          <div className="relative mx-auto max-w-4xl rounded-xl bg-gradient-to-b from-white/5 to-white/0 p-1">
            <div className="rounded-lg bg-background/50 backdrop-blur-xl p-8 border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-white/10 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-white/10 rounded w-1/2 animate-pulse animation-delay-200" />
                <div className="h-4 bg-white/10 rounded w-5/6 animate-pulse animation-delay-400" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}