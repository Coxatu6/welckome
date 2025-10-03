'use client'

import { siteContent } from '@/content/site-content'
import { motion } from 'framer-motion'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

export default function CodeExample() {
  return (
    <section className="py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {siteContent.codeExample.title}
          </h2>
          <p className="text-xl text-gray-400">
            {siteContent.codeExample.subtitle}
          </p>
        </motion.div>

        {/* Code Example */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* MDX Code */}
          <div className="relative">
            <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-background to-transparent z-10 rounded-t-xl" />
            <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 overflow-hidden">
              <div className="flex items-center gap-2 p-4 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-sm text-gray-400">example.mdx</span>
              </div>
              <SyntaxHighlighter
                language="jsx"
                style={vscDarkPlus}
                customStyle={{
                  background: 'transparent',
                  padding: '1.5rem',
                  margin: 0,
                  fontSize: '14px',
                }}
                showLineNumbers
              >
                {siteContent.codeExample.mdxCode}
              </SyntaxHighlighter>
            </div>
          </div>

          {/* Output Preview */}
          <div className="relative">
            <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 overflow-hidden h-full">
              <div className="flex items-center gap-2 p-4 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-sm text-gray-400">{siteContent.codeExample.outputTitle}</span>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white">Last year&apos;s snowfall</h3>
                  <p className="text-gray-300">
                    In 2023, the snowfall was above average. It was followed by a warm spring which caused flooding conditions in many of the nearby rivers.
                  </p>
                  {/* Mock Chart */}
                  <div className="mt-6 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-purple-500/20">
                    <div className="flex items-end justify-between h-32 gap-2">
                      {[40, 65, 45, 80, 55, 70, 85, 60, 75, 50, 65, 45].map((height, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-yellow-500 to-yellow-300 rounded-t"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 mt-2 text-center">
                      Monthly Snowfall Chart
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 mt-8"
        >
          {siteContent.codeExample.outputDescription}
        </motion.p>
      </div>
    </section>
  )
}