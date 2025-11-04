'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Box, Layers, Building2, Glasses, Printer, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Box,
    title: '3D Walkthrough',
    description: 'Immersive virtual tours that bring your architectural projects to life. Experience every detail before construction begins.',
    features: ['Photorealistic rendering', 'Interactive navigation', 'Multiple viewing angles', 'HD video output'],
    link: '/services/3d-walkthrough',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Layers,
    title: '3D Blueprint',
    description: 'Detailed three-dimensional blueprints that provide comprehensive visualization of your project structure and layout.',
    features: ['Precise measurements', 'Layer-by-layer views', 'Technical specifications', 'Editable formats'],
    link: '/services/3d-blueprint',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Building2,
    title: 'Building Elevation',
    description: 'Stunning exterior elevation designs that showcase your building from every angle with photorealistic quality.',
    features: ['Multiple perspectives', 'Material textures', 'Lighting effects', 'Landscape integration'],
    link: '/services/building-elevation',
    color: 'from-green-500 to-teal-500'
  },
  {
    icon: Glasses,
    title: 'VR Demo',
    description: 'Step into your future space with cutting-edge virtual reality technology. Experience the design like never before.',
    features: ['Full VR experience', 'Real-time interaction', 'Scale awareness', 'Customizable scenarios'],
    link: '/services/vr-demo',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: Printer,
    title: '3D Prints',
    description: 'Physical scale models of your projects created with precision 3D printing technology for presentations and analysis.',
    features: ['High detail accuracy', 'Multiple scale options', 'Durable materials', 'Fast turnaround'],
    link: '/services/3d-prints',
    color: 'from-indigo-500 to-blue-500'
  },
  {
    icon: Building2,
    title: 'Custom Solutions',
    description: 'Tailored visualization services for complexes, apartments, and societies with specific requirements.',
    features: ['Personalized approach', 'Flexible packages', 'Expert consultation', 'End-to-end support'],
    link: '#contact',
    color: 'from-amber-500 to-yellow-500'
  },
]

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="section-title mt-2">Comprehensive 3D Visualization Solutions</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            From concept to reality, we offer a complete suite of architectural visualization services tailored for your project needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-8 group"
              >
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={32} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-600">
                      <svg className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3">
                  <Link href={service.link} className="flex-1 text-center py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-all">
                    Learn More
                  </Link>
                  <a href="#contact" className="py-3 px-4 bg-accent-500 hover:bg-accent-600 text-white rounded-lg font-semibold transition-all">
                    <ArrowRight size={20} />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 gradient-bg rounded-2xl p-12 text-center text-white"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Not Sure Which Service You Need?</h3>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Book a free consultation with our experts and we'll help you choose the perfect solution for your project
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100">
              Book Free Consultation
            </a>
            <a href="#portfolio" className="btn-outline border-white text-white hover:bg-white/10">
              View Our Work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
