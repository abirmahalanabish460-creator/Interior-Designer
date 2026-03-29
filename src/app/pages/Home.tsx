import { motion } from 'motion/react';
import { Home as HomeIcon, Award, Users, Lightbulb } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const stats = [
    { icon: HomeIcon, label: 'Projects Completed', value: '200+' },
    { icon: Award, label: 'Design Awards', value: '25+' },
    { icon: Users, label: 'Happy Clients', value: '180+' },
    { icon: Lightbulb, label: 'Years Experience', value: '12+' },
  ];

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1672927936377-97d1be3976cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzc0Njg2MjU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Luxury Modern Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-sm tracking-[0.3em] text-gray-300 mb-4"
          >
            KOLKATA'S PREMIER INTERIOR DESIGN STUDIO
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-6xl md:text-8xl tracking-tight mb-6"
          >
            Designing
            <br />
            <span className="italic">Dreams into Reality</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            We create sophisticated, functional spaces that reflect your unique
            personality and lifestyle.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link
              to="/portfolio"
              className="px-8 py-3 bg-white text-black tracking-wider hover:bg-gray-200 transition-colors"
            >
              VIEW PORTFOLIO
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border border-white text-white tracking-wider hover:bg-white hover:text-black transition-all"
            >
              START YOUR PROJECT
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-[1px] h-16 bg-white"
          />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <Icon className="w-8 h-8 mx-auto mb-4 text-gray-400" strokeWidth={1.5} />
                  <p className="text-3xl md:text-4xl mb-2">{stat.value}</p>
                  <p className="text-sm text-gray-400 tracking-wider">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">OUR EXPERTISE</p>
            <h2 className="text-4xl md:text-5xl tracking-tight">Featured Projects</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden aspect-[4/5] cursor-pointer"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1586310520462-658e93388399?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYmVkcm9vbSUyMGludGVyaW9yJTIwZGVzaWdufGVufDF8fHx8MTc3NDY4NjI1OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Minimalist Bedroom"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-8">
                  <h3 className="text-2xl tracking-wider mb-2">Minimalist Bedroom</h3>
                  <p className="text-gray-300 text-sm">Residential • Modern</p>
                </div>
              </div>
            </motion.div>

            <div className="grid gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="relative group overflow-hidden aspect-[4/3] cursor-pointer"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758565811145-619f5e20f196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwaW50ZXJpb3IlMjBlbGVnYW50fGVufDF8fHx8MTc3NDc3MDMzOHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Modern Kitchen"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-8">
                    <h3 className="text-2xl tracking-wider mb-2">Contemporary Kitchen</h3>
                    <p className="text-gray-300 text-sm">Residential • Luxury</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="relative group overflow-hidden aspect-[4/3] cursor-pointer"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBvZmZpY2UlMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwxfHx8fDE3NzQ3NjIzMzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Office Interior"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-8">
                    <h3 className="text-2xl tracking-wider mb-2">Corporate Office</h3>
                    <p className="text-gray-300 text-sm">Commercial • Contemporary</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/portfolio"
              className="inline-block px-8 py-3 border border-white text-white tracking-wider hover:bg-white hover:text-black transition-all"
            >
              VIEW ALL PROJECTS
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">WHAT WE DO</p>
            <h2 className="text-4xl md:text-5xl tracking-tight">Our Services</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Residential Design', desc: 'Transform your home into a personalized sanctuary' },
              { title: 'Commercial Spaces', desc: 'Create inspiring work environments that drive success' },
              { title: 'Renovation & Remodeling', desc: 'Breathe new life into existing spaces' },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-black p-8 border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <h3 className="text-2xl tracking-wider mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.desc}</p>
                <Link
                  to="/services"
                  className="text-sm tracking-wider text-white hover:text-gray-300 transition-colors"
                >
                  LEARN MORE →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl tracking-tight mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Let's collaborate to bring your vision to life with our expert design services.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-3 bg-white text-black tracking-wider hover:bg-gray-200 transition-colors"
            >
              GET STARTED TODAY
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
