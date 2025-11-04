import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Check, ArrowRight } from 'lucide-react'

const servicesData: Record<string, any> = {
  '3d-walkthrough': {
    title: '3D Walkthrough Services',
    subtitle: 'Immersive Virtual Tours That Bring Your Projects to Life',
    description: 'Experience your architectural vision in stunning detail with our photorealistic 3D walkthrough services. Perfect for pre-sales, presentations, and stakeholder approvals.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
    features: [
      'Photorealistic rendering with accurate lighting and materials',
      'Interactive camera controls for complete navigation',
      'Multiple viewing angles and perspectives',
      'HD and 4K video output options',
      'Virtual reality compatible formats',
      'Customizable design elements and finishes',
      'Fast turnaround time (7-14 days)',
      'Unlimited revision rounds included',
    ],
    benefits: [
      'Increase pre-sales by up to 40%',
      'Help buyers visualize their future space',
      'Identify design issues before construction',
      'Enhance marketing materials and presentations',
      'Stand out from competitors',
    ],
    process: [
      { step: 1, title: 'Share Plans', desc: 'Provide architectural drawings and specifications' },
      { step: 2, title: 'Design Review', desc: 'We create initial renders for your approval' },
      { step: 3, title: 'Walkthrough Creation', desc: 'Full 3D walkthrough with animations' },
      { step: 4, title: 'Final Delivery', desc: 'Receive files in your preferred format' },
    ],
    pricing: 'Starting from $2,999',
    idealFor: ['Residential Complexes', 'Apartments', 'Villas', 'Commercial Spaces', 'Mixed-Use Developments'],
  },
  '3d-blueprint': {
    title: '3D Blueprint Services',
    subtitle: 'Detailed Three-Dimensional Technical Drawings',
    description: 'Transform traditional 2D blueprints into comprehensive 3D visualizations that provide better understanding of spatial relationships and design intent.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
    features: [
      'Accurate measurements and dimensions',
      'Layer-by-layer visualization',
      'Technical specifications included',
      'Editable CAD formats (DWG, DXF)',
      'Multiple view angles',
      'Color-coded system identification',
      'Compliance with building codes',
      'PDF and digital delivery',
    ],
    benefits: [
      'Better communication with contractors',
      'Reduce construction errors',
      'Faster approval processes',
      'Improved project coordination',
      'Professional presentation materials',
    ],
    process: [
      { step: 1, title: 'Submit Drawings', desc: 'Send us your 2D plans and specifications' },
      { step: 2, title: '3D Modeling', desc: 'We create detailed 3D blueprints' },
      { step: 3, title: 'Technical Review', desc: 'Verification of accuracy and standards' },
      { step: 4, title: 'Delivery', desc: 'Receive files in multiple formats' },
    ],
    pricing: 'Starting from $1,499',
    idealFor: ['Architects', 'Engineers', 'Contractors', 'Developers', 'Municipal Approvals'],
  },
  'building-elevation': {
    title: 'Building Elevation Services',
    subtitle: 'Stunning Exterior Visualizations',
    description: 'Showcase your building designs with photorealistic elevation renders that capture every architectural detail, material, and landscaping element.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    features: [
      'Multiple perspective views (front, side, aerial)',
      'Realistic material textures and finishes',
      'Advanced lighting and shadow effects',
      'Landscape and context integration',
      'Day and night scene options',
      'Weather condition variations',
      'High-resolution output (up to 8K)',
      'Print-ready formats',
    ],
    benefits: [
      'Impress potential buyers and investors',
      'Win more project bids',
      'Expedite approval processes',
      'Create compelling marketing materials',
      'Visualize multiple design options',
    ],
    process: [
      { step: 1, title: 'Design Brief', desc: 'Share elevation drawings and material specs' },
      { step: 2, title: '3D Modeling', desc: 'Create detailed exterior models' },
      { step: 3, title: 'Rendering', desc: 'Apply materials, lighting, and environment' },
      { step: 4, title: 'Finalization', desc: 'Deliver high-resolution images' },
    ],
    pricing: 'Starting from $999',
    idealFor: ['Residential Projects', 'Commercial Buildings', 'Institutional Buildings', 'Renovation Projects', 'Heritage Restoration'],
  },
  'vr-demo': {
    title: 'VR Demo Services',
    subtitle: 'Immersive Virtual Reality Experiences',
    description: 'Step into your future space with cutting-edge VR technology. Let clients experience the design at full scale before construction begins.',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80',
    features: [
      'Full 360-degree VR environment',
      'Real-time interaction and navigation',
      'Scale-accurate representations',
      'Compatible with major VR headsets',
      'Customizable design elements',
      'Multi-user experiences available',
      'Web-based VR option (no headset needed)',
      'Analytics and user feedback tracking',
    ],
    benefits: [
      'Revolutionary client engagement',
      'Reduce design change requests',
      'Accelerate decision-making',
      'Create memorable presentations',
      'Competitive advantage in sales',
    ],
    process: [
      { step: 1, title: 'Requirements', desc: 'Define VR scope and interactions' },
      { step: 2, title: 'VR Development', desc: 'Build immersive environment' },
      { step: 3, title: 'Testing', desc: 'Quality assurance across devices' },
      { step: 4, title: 'Deployment', desc: 'Deliver with setup support' },
    ],
    pricing: 'Starting from $4,999',
    idealFor: ['Luxury Properties', 'Show Homes', 'Commercial Spaces', 'Property Exhibitions', 'Investor Presentations'],
  },
  '3d-prints': {
    title: '3D Printing Services',
    subtitle: 'Physical Scale Models for Presentations',
    description: 'Bring your designs into the physical world with precision 3D printed architectural models. Perfect for presentations, analysis, and client approvals.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80',
    features: [
      'High detail accuracy (0.1mm precision)',
      'Multiple scale options (1:50 to 1:500)',
      'Durable materials (PLA, ABS, Resin)',
      'Color options and painting available',
      'Modular designs for large projects',
      'Base and display case included',
      'Fast production (3-7 days)',
      'Worldwide shipping available',
    ],
    benefits: [
      'Tangible presentation materials',
      'Better spatial understanding',
      'Impressive client meetings',
      'Trade show and exhibition ready',
      'Keepsake for completed projects',
    ],
    process: [
      { step: 1, title: 'Model Preparation', desc: 'Share 3D files or we create them' },
      { step: 2, title: 'Scale Selection', desc: 'Choose appropriate scale and materials' },
      { step: 3, title: 'Printing', desc: 'Precision 3D printing process' },
      { step: 4, title: 'Finishing', desc: 'Quality check and delivery' },
    ],
    pricing: 'Starting from $799',
    idealFor: ['Architectural Firms', 'Real Estate Developers', 'Design Studios', 'Educational Institutions', 'Museum Exhibits'],
  },
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = servicesData[params.slug]

  if (!service) {
    notFound()
  }

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="relative hero-pattern py-20 mb-16">
        <div className="container mx-auto px-4">
          <Link href="/#services" className="inline-flex items-center text-white hover:text-accent-400 mb-8 transition">
            <ArrowLeft size={20} className="mr-2" />
            Back to Services
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">{service.title}</h1>
              <p className="text-2xl mb-8 text-white/90">{service.subtitle}</p>
              <p className="text-lg mb-8 text-white/80">{service.description}</p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100">
                  Book a Demo Now
                </a>
                <a href="#pricing" className="btn-outline border-white text-white hover:bg-white/10">
                  View Pricing
                </a>
              </div>
            </div>

            <div className="relative">
              <img
                src={service.image}
                alt={service.title}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Features */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Service Features</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {service.features.map((feature: string, index: number) => (
              <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm">
                <Check className="text-primary-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-16 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Key Benefits</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {service.benefits.map((benefit: string, index: number) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Check className="text-primary-600" size={24} />
                </div>
                <p className="text-gray-800 font-semibold">{benefit}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Process</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {service.process.map((item: any) => (
              <div key={item.step} className="text-center">
                <div className="bg-primary-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Ideal For */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Ideal For</h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {service.idealFor.map((item: string, index: number) => (
              <div key={index} className="bg-primary-600 text-white px-6 py-3 rounded-full font-semibold">
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* Pricing & CTA */}
        <section id="pricing" className="gradient-bg rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">{service.pricing}</h2>
          <p className="text-xl mb-8 text-white/90">
            Custom packages available based on project size and requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100 group">
              Get Started Today
              <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" size={20} />
            </a>
            <a href="#contact" className="btn-outline border-white text-white hover:bg-white/10">
              Request Custom Quote
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  return [
    { slug: '3d-walkthrough' },
    { slug: '3d-blueprint' },
    { slug: 'building-elevation' },
    { slug: 'vr-demo' },
    { slug: '3d-prints' },
  ]
}
