'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { achievements } from '@/data/achievements'
import { Trophy, Award, Star } from 'lucide-react'

export default function Achievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const getIcon = (index: number) => {
    if (index === 0) return <Trophy size={32} className="text-yellow-500" />
    if (index === 1) return <Award size={32} className="text-blue-500" />
    return <Star size={32} className="text-green-500" />
  }

  return (
    <section id="achievements" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title text-center">Achievements</h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="card hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start space-x-6">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary/10 to-blue-600/10 rounded-xl flex items-center justify-center">
                    {getIcon(index)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white hover:text-primary transition-colors duration-200">
                          {achievement.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                          {achievement.year}
                        </p>
                      </div>

                      {/* Rank/Status */}
                      {achievement.rank && (
                        <div className="text-right">
                          <span className="inline-block px-4 py-2 bg-primary/10 text-primary font-bold text-lg rounded-full">
                            {achievement.rank}
                          </span>
                          {achievement.participants && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              among {achievement.participants} participants
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Achievement Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="text-center p-8 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-xl border border-yellow-200 dark:border-yellow-700">
              <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy size={32} className="text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-3xl font-bold text-yellow-700 dark:text-yellow-300 mb-2">AIR 9</h3>
              <p className="text-yellow-600 dark:text-yellow-400 font-medium">
                GGSIPU Lateral Entry
              </p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-3xl font-bold text-blue-700 dark:text-blue-300 mb-2">AIR 253</h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium">
                GATE 2023 (CS)
              </p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} className="text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-3xl font-bold text-green-700 dark:text-green-300 mb-2">9.0</h3>
              <p className="text-green-600 dark:text-green-400 font-medium">
                CGPA (B.Tech)
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
