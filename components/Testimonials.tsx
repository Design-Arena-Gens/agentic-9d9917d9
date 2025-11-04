'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Developer, Skyline Constructions',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    rating: 5,
    text: 'Aayam Arts transformed our apartment complex project with stunning 3D walkthroughs. Sales increased by 40% after presenting their visualizations to potential buyers!',
  },
  {
    name: 'Priya Sharma',
    role: 'Architect, Urban Design Studio',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    rating: 5,
    text: 'The attention to detail in their building elevations is exceptional. They understood our vision perfectly and delivered beyond expectations. Highly recommended!',
  },
  {
    name: 'Amit Patel',
    role: 'Project Manager, Metro Builders',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
    rating: 5,
    text: 'Their VR demos helped us identify design issues early in the planning phase, saving significant time and money. Professional team with cutting-edge technology!',
  },
  {
    name: 'Sneha Reddy',
    role: 'Interior Designer, Luxe Interiors',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    rating: 5,
    text: 'The 3D blueprints were incredibly detailed and helped us coordinate perfectly with contractors. Communication throughout was excellent and timely.',
  },
  {
    name: 'Vikram Singh',
    role: 'Director, Heritage Properties',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    rating: 5,
    text: 'Outstanding service! The 3D printed models were perfect for our investor presentations. Aayam Arts is now our go-to partner for all visualization needs.',
  },
  {
    name: 'Meera Nair',
    role: 'Society President, Green Valley Apartments',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&q=80',
    rating: 5,
    text: 'They helped us visualize our society renovation project beautifully. The renders were so realistic that we could make informed decisions with confidence.',
  },
]

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="section-title mt-2">What Our Clients Say</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            Don't just take our word for it - hear from the clients who've experienced our exceptional service
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow relative"
            >
              <Quote className="absolute top-4 right-4 text-primary-100" size={48} />

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                ))}
              </div>

              <p className="text-gray-600 mb-6 italic relative z-10">"{testimonial.text}"</p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-600 mb-6">Join hundreds of satisfied clients who trust Aayam Arts</p>
          <a href="#contact" className="btn-primary">
            Become Our Next Success Story
          </a>
        </motion.div>
      </div>
    </section>
  )
}
