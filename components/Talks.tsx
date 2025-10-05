'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { talks } from '@/data/talks'
import { Mic, Users, Presentation } from 'lucide-react'

export default function Talks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const getIcon = (type: string) => {
    switch (type) {
      case 'talk':
        return <Mic size={24} className="text-primary" />
      case 'workshop':
        return <Users size={24} className="text-primary" />
      case 'demo':
        return <Presentation size={24} className="text-primary" />
      default:
        return <Mic size={24} className="text-primary" />
    }
  }

  return (
    <section id="talks" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title text-center">Talks & Presentations</h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {talks.map((talk, index) => (
              <motion.div
                key={talk.id}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="card hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start space-x-6">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    {getIcon(talk.type)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white hover:text-primary transition-colors duration-200">
                        {talk.title}
                      </h3>
                      <p className="text-primary font-medium mt-1">
                        {talk.venue}
                      </p>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {talk.description}
                    </p>

                    {/* Meta Information */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <span className="flex items-center space-x-1">
                          <span>📅</span>
                          <span>{talk.date}</span>
                        </span>
                        {talk.duration && (
                          <span className="flex items-center space-x-1">
                            <span>⏱️</span>
                            <span>{talk.duration}</span>
                          </span>
                        )}
                        <span className="capitalize bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full text-xs">
                          {talk.type}
                        </span>
                      </div>

                      <button className="text-primary hover:text-blue-700 transition-colors duration-200 text-sm font-medium">
                        View Details →
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Speaking Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="text-center p-6 bg-white dark:bg-gray-700 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Technical Talks
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Delivered comprehensive talks on ML optimization and edge computing
              </p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-gray-700 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Workshops
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Conducted hands-on workshops on cloud automation and infrastructure
              </p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-gray-700 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Presentation size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Live Demos
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Showcased real-time AI inference and edge computing capabilities
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
