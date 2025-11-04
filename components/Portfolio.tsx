'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { ExternalLink, Play } from 'lucide-react'

const categories = ['All', '3D Walkthrough', 'Blueprints', 'Elevations', 'VR Demos', '3D Prints']

const portfolioItems = [
  {
    id: 1,
    title: 'Luxury Apartment Complex',
    category: '3D Walkthrough',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    type: 'video',
    description: 'Complete 3D walkthrough of 50-unit luxury complex',
  },
  {
    id: 2,
    title: 'Commercial Plaza Blueprint',
    category: 'Blueprints',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    type: 'image',
    description: 'Detailed 3D blueprint for commercial development',
  },
  {
    id: 3,
    title: 'Modern Villa Elevation',
    category: 'Elevations',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    type: 'image',
    description: 'Contemporary villa with stunning facade design',
  },
  {
    id: 4,
    title: 'Society VR Experience',
    category: 'VR Demos',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
    type: 'video',
    description: 'Immersive VR tour of residential society',
  },
  {
    id: 5,
    title: 'Architectural Scale Model',
    category: '3D Prints',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
    type: 'image',
    description: 'Precision 3D printed architectural model',
  },
  {
    id: 6,
    title: 'Penthouse Walkthrough',
    category: '3D Walkthrough',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    type: 'video',
    description: 'Ultra-luxury penthouse virtual tour',
  },
  {
    id: 7,
    title: 'Mixed-Use Development',
    category: 'Blueprints',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
    type: 'image',
    description: 'Comprehensive blueprint for mixed-use complex',
  },
  {
    id: 8,
    title: 'Coastal Resort Elevation',
    category: 'Elevations',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    type: 'image',
    description: 'Beachfront resort with tropical design',
  },
  {
    id: 9,
    title: 'Township Master Plan',
    category: '3D Prints',
    image: 'https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=800&q=80',
    type: 'image',
    description: 'Large scale township model print',
  },
]

export default function Portfolio() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null)

  const filteredItems = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory)

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Portfolio</span>
          <h2 className="section-title mt-2">Our Work Speaks for Itself</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            Explore our diverse portfolio of successfully delivered projects across residential, commercial, and mixed-use developments
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>

                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform">
                      <Play className="text-white" size={32} fill="white" />
                    </div>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <span className="inline-block bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/90 text-sm mb-3">{item.description}</p>
                  <div className="flex items-center text-white font-semibold">
                    View Details <ExternalLink size={18} className="ml-2" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Ready to See Your Project Come to Life?</h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Let us create stunning visualizations for your residential, commercial, or mixed-use development project
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="btn-primary">
                Start Your Project Today
              </a>
              <a href="#contact" className="btn-secondary">
                Request a Quote
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal (simplified) */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div className="max-w-5xl w-full bg-white rounded-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[70vh]">
              <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-8">
              <h3 className="text-3xl font-bold mb-2">{selectedItem.title}</h3>
              <p className="text-gray-600 mb-6">{selectedItem.description}</p>
              <a href="#contact" className="btn-primary">
                Get Similar Service
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
