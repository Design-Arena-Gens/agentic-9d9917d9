import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 gradient-text">Aayam Arts</h3>
            <p className="mb-4 text-gray-400">
              Transforming architectural visions into stunning 3D realities. We bring your projects to life with cutting-edge visualization technology.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary-400 transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-primary-400 transition">Home</Link></li>
              <li><Link href="#services" className="hover:text-primary-400 transition">Services</Link></li>
              <li><Link href="#portfolio" className="hover:text-primary-400 transition">Portfolio</Link></li>
              <li><Link href="#process" className="hover:text-primary-400 transition">Our Process</Link></li>
              <li><Link href="#contact" className="hover:text-primary-400 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li><Link href="/services/3d-walkthrough" className="hover:text-primary-400 transition">3D Walkthrough</Link></li>
              <li><Link href="/services/3d-blueprint" className="hover:text-primary-400 transition">3D Blueprint</Link></li>
              <li><Link href="/services/building-elevation" className="hover:text-primary-400 transition">Building Elevation</Link></li>
              <li><Link href="/services/vr-demo" className="hover:text-primary-400 transition">VR Demo</Link></li>
              <li><Link href="/services/3d-prints" className="hover:text-primary-400 transition">3D Prints</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary-400 mt-1 flex-shrink-0" />
                <span>123 Design Street, Creative City, CC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary-400 flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-primary-400 transition">+1 (234) 567-890</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary-400 flex-shrink-0" />
                <a href="mailto:info@aayamarts.com" className="hover:text-primary-400 transition">info@aayamarts.com</a>
              </li>
            </ul>
            <div className="mt-6">
              <a href="#contact" className="btn-primary text-sm inline-block">
                Book a Demo Now
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Aayam Arts. All rights reserved. | <Link href="/privacy" className="hover:text-primary-400 transition">Privacy Policy</Link> | <Link href="/terms" className="hover:text-primary-400 transition">Terms of Service</Link></p>
        </div>
      </div>
    </footer>
  )
}
