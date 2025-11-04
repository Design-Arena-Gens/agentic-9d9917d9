'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTASection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 hero-pattern"></div>

      {/* Animated Background Shapes */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-accent-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center text-white"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-8"
          >
            <Sparkles className="text-accent-400" size={20} />
            <span className="font-semibold">Limited Time Offer - 20% Off on First Project</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Ready to Transform Your{' '}
            <span className="text-accent-400">Architectural Vision?</span>
          </h2>

          <p className="text-xl md:text-2xl mb-10 text-white/90 leading-relaxed">
            Get a free consultation and discover how our 3D visualization services can elevate your project and accelerate your sales
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <a href="#contact" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100 shadow-xl group min-w-[200px]">
              Book Free Demo
              <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" size={20} />
            </a>
            <a href="tel:+1234567890" className="btn-outline border-white text-white hover:bg-white/10 backdrop-blur-sm min-w-[200px]">
              Call Now: +1 234-567-890
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto pt-8 border-t border-white/20">
            <div>
              <div className="text-3xl font-bold mb-1">500+</div>
              <div className="text-white/80 text-sm">Projects Delivered</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">99%</div>
              <div className="text-white/80 text-sm">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-white/80 text-sm">Support Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">15+</div>
              <div className="text-white/80 text-sm">Years Experience</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
