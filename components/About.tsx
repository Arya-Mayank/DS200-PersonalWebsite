'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="section-title text-center">About Me</h2>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
          >
            <p>
              I am Mayank Arya, a Computer Science engineer focused on accelerating machine learning workloads on heterogeneous systems. I am currently pursuing my PhD @ DREAM:Lab, CDS at Indian Institue of Science. My current work explores optimization of large language models (LLMs) and deep neural networks (DNNs) for real-time, resource-constrained environments such as NVIDIA Jetson Devices.
            </p>
            
            <p>
              My interests span compound AI scheduling, distributed inference, video-based streaming pipelines, and model performance benchmarking on edge hardware. I have also contributed to full-stack systems and cloud infrastructure automation using Azure, AWS, and Terraform.
            </p>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Education</h3>
            
            <div className="space-y-6">
              <div className="card">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                      B.Tech, Computer Science and Engineering
                    </h4>
                    <p className="text-primary font-medium">
                      Maharaja Agrasen Institute of Technology
                    </p>
                  </div>
                  <div className="text-right mt-2 md:mt-0">
                    <p className="text-gray-600 dark:text-gray-400">2020–2023</p>
                    <p className="text-lg font-semibold text-primary">CGPA 9.0/10</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                      Diploma, Computer Engineering
                    </h4>
                    <p className="text-primary font-medium">
                      Guru Nanak Dev Institute of Technology
                    </p>
                  </div>
                  <div className="text-right mt-2 md:mt-0">
                    <p className="text-gray-600 dark:text-gray-400">2017–2020</p>
                    <p className="text-lg font-semibold text-primary">75%</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Key Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Research Focus</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">AI</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Edge AI Systems</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Optimizing ML models for resource-constrained edge devices
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">⚡</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Performance Benchmarking</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Systematic evaluation of AI model performance on edge hardware
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">🌐</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Distributed Inference</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Multi-device LLM partitioning and tensor communication
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">☁️</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Cloud Infrastructure</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Automation and DevOps for scalable AI deployments
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
