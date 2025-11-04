'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Clock, Shield, Zap, HeadphonesIcon } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Industry Expertise',
    description: '15+ years of experience in architectural visualization with award-winning projects',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Skilled professionals specializing in 3D modeling, rendering, and VR technology',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    description: 'Quick project delivery without compromising on quality or attention to detail',
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: '99% client satisfaction with rigorous quality control at every stage',
  },
  {
    icon: Zap,
    title: 'Latest Technology',
    description: 'Cutting-edge software and hardware for photorealistic visualizations',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Dedicated support team available round the clock for your queries',
  },
]

export default function WhyChooseUs() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="section-title mt-2">What Makes Us Different</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            We combine technical excellence with creative vision to deliver exceptional results that exceed expectations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="text-primary-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
