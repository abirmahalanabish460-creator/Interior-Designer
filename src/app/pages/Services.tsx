import { motion } from 'motion/react';
import { Home as HomeIcon, Building2, Palette, Ruler, Lightbulb, Package } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Services() {
  const services = [
    {
      icon: HomeIcon,
      title: 'Residential Interior Design',
      description: 'Create your dream home with personalized design solutions that reflect your lifestyle and aesthetic preferences. From concept to completion.',
      features: ['Living rooms & bedrooms', 'Kitchen & dining spaces', 'Bathroom design', 'Custom furniture'],
      price: 'Starting from ₹2,500/sq ft',
    },
    {
      icon: Building2,
      title: 'Commercial Design',
      description: 'Professional workspace design that enhances productivity and reflects your brand identity. Retail, office, and co-working spaces.',
      features: ['Office interiors', 'Retail store design', 'Co-working spaces', 'Reception areas'],
      price: 'Starting from ₹3,000/sq ft',
    },
    {
      icon: Palette,
      title: 'Complete Renovation',
      description: 'Transform existing spaces with comprehensive renovation services. We handle everything from demolition to final touches.',
      features: ['Space planning', 'Structural modifications', 'Complete redesign', 'Project management'],
      price: 'Starting from ₹1,800/sq ft',
    },
    {
      icon: Ruler,
      title: 'Space Planning',
      description: 'Optimize your space with smart layout designs that maximize functionality while maintaining aesthetic appeal.',
      features: ['Layout optimization', '3D visualization', 'Furniture arrangement', 'Traffic flow analysis'],
      price: 'Starting from ₹50,000',
    },
    {
      icon: Lightbulb,
      title: 'Lighting Design',
      description: 'Create the perfect ambiance with strategic lighting solutions. Natural and artificial lighting design for every space.',
      features: ['Ambient lighting', 'Task lighting', 'Accent lighting', 'Smart home integration'],
      price: 'Starting from ₹30,000',
    },
    {
      icon: Package,
      title: 'Turnkey Solutions',
      description: 'End-to-end design and execution services. We handle everything from design to furniture installation and handover.',
      features: ['Complete project management', 'Vendor coordination', 'Quality assurance', 'Timely delivery'],
      price: 'Custom pricing',
    },
  ];

  return (
    <div className="bg-black text-white pt-24 min-h-screen">
      {/* Header with Background */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1771434531234-84b14828a4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMG1hdGVyaWFscyUyMHNhbXBsZXN8ZW58MXx8fHwxNzc0NzcwMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Design Materials"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto text-center"
        >
          <p className="text-sm tracking-[0.3em] text-gray-300 mb-4">WHAT WE OFFER</p>
          <h1 className="text-5xl md:text-7xl tracking-tight mb-6">Our Services</h1>
          <p className="text-gray-300 text-lg">
            Comprehensive interior design solutions tailored to your needs
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-gray-900 p-8 border border-gray-800 hover:border-gray-700 transition-colors group"
                >
                  <Icon className="w-10 h-10 mb-6 text-gray-400 group-hover:text-white transition-colors" strokeWidth={1.5} />
                  <h3 className="text-2xl tracking-wider mb-4">{service.title}</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-500 flex items-center gap-2">
                        <span className="w-1 h-1 bg-gray-600 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-6 border-t border-gray-800">
                    <p className="text-sm text-gray-500 mb-4">{service.price}</p>
                    <Link
                      to="/contact"
                      className="inline-block text-sm tracking-wider text-white hover:text-gray-300 transition-colors"
                    >
                      GET QUOTE →
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-900 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">HOW WE WORK</p>
            <h2 className="text-4xl md:text-5xl tracking-tight">Our Design Process</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'Understanding your vision and requirements' },
              { step: '02', title: 'Concept Design', desc: 'Creating initial design concepts and mood boards' },
              { step: '03', title: 'Development', desc: 'Detailed drawings, 3D renders, and material selection' },
              { step: '04', title: 'Execution', desc: 'Project management and quality installation' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-5xl text-gray-800 mb-4">{item.step}</p>
                <h3 className="text-xl tracking-wider mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">WHY CHOOSE US</p>
            <h2 className="text-4xl md:text-5xl tracking-tight">Our Advantages</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6">
                {[
                  { title: '12+ Years Experience', desc: 'Proven expertise in creating exceptional spaces' },
                  { title: 'Personalized Approach', desc: 'Every design is unique and tailored to your needs' },
                  { title: 'Quality Craftsmanship', desc: 'Working with the best vendors and materials' },
                  { title: 'Timely Delivery', desc: 'Committed to completing projects on schedule' },
                ].map((item, idx) => (
                  <div key={idx} className="border-l-2 border-gray-800 pl-6">
                    <h3 className="text-xl tracking-wider mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5]"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1697817665440-f988c6d5080f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLb2xrYXRhJTIwSW5kaWElMjB2aWN0b3JpYSUyMG1lbW9yaWFsJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3NDc3MDMzNnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Kolkata Architecture"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl tracking-tight mb-6">
              Let's Start Your Design Journey
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Schedule a consultation to discuss your project and get a personalized quote.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-3 bg-white text-black tracking-wider hover:bg-gray-200 transition-colors"
            >
              SCHEDULE CONSULTATION
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
