'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { publications } from '@/data/publications'
import { ExternalLink, FileText } from 'lucide-react'

export default function Publications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="publications" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title text-center">Publications</h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {publications.map((publication, index) => (
              <motion.div
                key={publication.id}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="card hover:shadow-xl transition-shadow duration-300"
              >
                <div className="space-y-4">
                  {/* Publication Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white hover:text-primary transition-colors duration-200">
                        {publication.title}
                      </h3>
                      <p className="text-primary font-medium mt-2">
                        {publication.authors.join(', ')}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      publication.status === 'published' 
                        ? 'bg-green-100 text-green-800' 
                        : publication.status === 'working-paper'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {publication.status === 'published' ? 'Published' :
                       publication.status === 'working-paper' ? 'Working Paper' : 'Submitted'}
                    </span>
                  </div>

                  {/* Publication Details */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-gray-600 dark:text-gray-400">
                        <span className="font-semibold">Venue:</span> {publication.venue}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400">
                        <span className="font-semibold">Year:</span> {publication.year}
                      </p>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex space-x-4">
                      {publication.doi && (
                        <a
                          href={publication.doi}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-primary hover:text-blue-700 transition-colors duration-200"
                        >
                          <ExternalLink size={16} />
                          <span className="text-sm font-medium">DOI</span>
                        </a>
                      )}
                      {publication.arxiv && (
                        <a
                          href={publication.arxiv}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-200"
                        >
                          <FileText size={16} />
                          <span className="text-sm font-medium">arXiv</span>
                        </a>
                      )}
                      <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-200">
                        <FileText size={16} />
                        <span className="text-sm font-medium">PDF</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Research Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 p-8 bg-gradient-to-r from-primary/5 to-blue-600/5 rounded-xl border border-primary/20"
          >
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Research Focus
              </h3>
              <p className="text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
                My research focuses on optimizing AI system performance on heterogeneous edge platforms, 
                with particular emphasis on compound AI scheduling, distributed inference, and real-time 
                video processing pipelines. I explore the trade-offs between accuracy, throughput, and 
                resource utilization in resource-constrained environments.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-6">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  Edge AI Systems
                </span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  Compound AI Scheduling
                </span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  Distributed Inference
                </span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  Performance Benchmarking
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
