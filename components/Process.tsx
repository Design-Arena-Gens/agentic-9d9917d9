'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MessageSquare, PenTool, Monitor, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: MessageSquare,
    title: 'Consultation',
    description: 'We discuss your project requirements, vision, and objectives in detail',
    step: '01',
  },
  {
    icon: PenTool,
    title: 'Design & Planning',
    description: 'Our team creates detailed plans and mockups based on your specifications',
    step: '02',
  },
  {
    icon: Monitor,
    title: 'Development',
    description: 'We bring your project to life with cutting-edge 3D visualization technology',
    step: '03',
  },
  {
    icon: CheckCircle,
    title: 'Delivery & Support',
    description: 'Final delivery with revisions and ongoing support for your satisfaction',
    step: '04',
  },
]

export default function Process() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="process" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Our Process</span>
          <h2 className="section-title mt-2">How We Work</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            A streamlined, transparent process designed to deliver exceptional results efficiently
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-600" style={{ width: 'calc(100% - 8rem)', left: '4rem' }}></div>

          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="bg-white w-32 h-32 rounded-full border-4 border-primary-600 flex items-center justify-center relative z-10">
                      <Icon className="text-primary-600" size={48} />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-accent-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg z-20">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <a href="#contact" className="btn-primary">
            Start Your Project Journey
          </a>
        </motion.div>
      </div>
    </section>
  )
}
