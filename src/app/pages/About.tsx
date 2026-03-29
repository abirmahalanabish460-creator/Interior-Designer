import { motion } from 'motion/react';
import { Award, Home as HomeIcon, Heart, Users } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function About() {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'We are deeply passionate about creating spaces that inspire and delight.',
    },
    {
      icon: HomeIcon,
      title: 'Functionality',
      description: 'Beautiful design must be practical and enhance the way you live and work.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with clients to bring their unique vision to life.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to the highest standards of design and execution.',
    },
  ];

  const team = [
    {
      name: 'Ananya Chatterjee',
      role: 'Founder & Principal Designer',
      image: 'https://images.unsplash.com/photo-1586310520462-658e93388399?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYmVkcm9vbSUyMGludGVyaW9yJTIwZGVzaWdufGVufDF8fHx8MTc3NDY4NjI1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Rohan Banerjee',
      role: 'Senior Interior Designer',
      image: 'https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBvZmZpY2UlMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwxfHx8fDE3NzQ3NjIzMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Priya Ghosh',
      role: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1758565811145-619f5e20f196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwaW50ZXJpb3IlMjBlbGVnYW50fGVufDF8fHx8MTc3NDc3MDMzOHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="bg-black text-white pt-24 min-h-screen">
      {/* Header */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">ABOUT US</p>
            <h1 className="text-5xl md:text-7xl tracking-tight mb-6">Our Story</h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Founded in 2012, Space & Soul has been transforming spaces across Kolkata,
              creating interiors that blend aesthetics with functionality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl tracking-tight mb-6">Creating Spaces, Building Dreams</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Space & Soul was born from a simple belief: that the spaces we inhabit profoundly
                  influence our lives. Founded by Ananya Chatterjee, a Kolkata native with a passion
                  for design, our studio has grown from a one-person operation to a team of dedicated
                  professionals.
                </p>
                <p>
                  Over the past 12 years, we've completed over 200 projects across residential,
                  commercial, and hospitality sectors. Our work has been featured in leading design
                  publications and has earned numerous accolades for innovation and excellence.
                </p>
                <p>
                  Drawing inspiration from Kolkata's rich architectural heritage while embracing
                  contemporary design principles, we create spaces that are timeless yet modern,
                  functional yet beautiful. Each project is a collaboration, a journey we take
                  with our clients to realize their vision.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1672927936377-97d1be3976cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzc0Njg2MjU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Modern Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 border border-gray-800 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-900 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">OUR VALUES</p>
            <h2 className="text-4xl md:text-5xl tracking-tight">What Guides Us</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 border border-gray-700 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-gray-400" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl tracking-wider mb-3">{value.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">MEET THE TEAM</p>
            <h2 className="text-4xl md:text-5xl tracking-tight mb-6">Our Design Experts</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A talented team of designers, architects, and project managers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-4">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                </div>
                <h3 className="text-xl tracking-wider mb-1">{member.name}</h3>
                <p className="text-sm text-gray-400">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-gray-900 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">RECOGNITION</p>
            <h2 className="text-4xl md:text-5xl tracking-tight">Awards & Achievements</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { year: '2025', award: 'Best Residential Interior Design', org: 'Kolkata Design Awards' },
              { year: '2024', award: 'Excellence in Sustainable Design', org: 'Indian Design Forum' },
              { year: '2023', award: 'Designer of the Year', org: 'Bengal Architecture Council' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="p-8 border border-gray-800"
              >
                <p className="text-3xl mb-4">{item.year}</p>
                <h3 className="text-lg tracking-wider mb-2">{item.award}</h3>
                <p className="text-sm text-gray-400">{item.org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">TESTIMONIALS</p>
            <h2 className="text-4xl md:text-5xl tracking-tight">What Clients Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                quote: "Space & Soul transformed our apartment into a dream home. Their attention to detail and understanding of our needs was exceptional.",
                author: "Rajesh & Meera Kumar",
                project: "Residential Project, Salt Lake"
              },
              {
                quote: "The team's professionalism and creative vision helped us create a stunning office space that our employees love.",
                author: "Amit Dasgupta",
                project: "Corporate Office, Sector V"
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gray-900 p-8 border border-gray-800"
              >
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <p className="tracking-wider mb-1">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.project}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
