import { motion } from 'motion/react';
import { useState } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'hospitality', label: 'Hospitality' },
    { id: 'office', label: 'Office' },
  ];

  const portfolioItems = [
    {
      id: 1,
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1672927936377-97d1be3976cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzc0Njg2MjU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Modern Living Room',
      description: 'Luxury Apartment, Kolkata',
    },
    {
      id: 2,
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1586310520462-658e93388399?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYmVkcm9vbSUyMGludGVyaW9yJTIwZGVzaWdufGVufDF8fHx8MTc3NDY4NjI1OXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Minimalist Bedroom',
      description: 'Contemporary Home',
    },
    {
      id: 3,
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1758565811145-619f5e20f196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwaW50ZXJpb3IlMjBlbGVnYW50fGVufDF8fHx8MTc3NDc3MDMzOHww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Contemporary Kitchen',
      description: 'Modern Villa',
    },
    {
      id: 4,
      category: 'office',
      image: 'https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBvZmZpY2UlMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwxfHx8fDE3NzQ3NjIzMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Corporate Office',
      description: 'Tech Company HQ',
    },
    {
      id: 5,
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1572742482459-e04d6cfdd6f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXRocm9vbSUyMGludGVyaW9yJTIwbWFyYmxlfGVufDF8fHx8MTc3NDcyODM5NXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Luxury Bathroom',
      description: 'Marble & Elegance',
    },
    {
      id: 6,
      category: 'hospitality',
      image: 'https://images.unsplash.com/photo-1669131196140-49591336b13e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkZXNpZ24lMjBtb2Rlcm58ZW58MXx8fHwxNzc0NzA1MjgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Fine Dining Restaurant',
      description: 'Modern Elegance',
    },
    {
      id: 7,
      category: 'hospitality',
      image: 'https://images.unsplash.com/photo-1723465302725-ff46b3e165f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGxvYmJ5JTIwaW50ZXJpb3IlMjBsdXh1cnl8ZW58MXx8fHwxNzc0NzcwMzM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Hotel Lobby',
      description: 'Luxury Hospitality',
    },
    {
      id: 8,
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1765766601447-9e11ad2356da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3IlMjBmdXJuaXR1cmUlMjBlbGVnYW50fGVufDF8fHx8MTc3NDc3MDMzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Elegant Living Space',
      description: 'Classic Contemporary',
    },
    {
      id: 9,
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1758800601486-75c3865cc9a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvciUyMGNpdHl2aWV3fGVufDF8fHx8MTc3NDc3MDMzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Urban Apartment',
      description: 'City Living',
    },
    {
      id: 10,
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1675756688096-f3fcf590de9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB0cmFkaXRpb25hbCUyMG1vZGVybiUyMGludGVyaW9yJTIwZnVzaW9ufGVufDF8fHx8MTc3NDc3MDM0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Indian Modern Fusion',
      description: 'Traditional Meets Contemporary',
    },
    {
      id: 11,
      category: 'commercial',
      image: 'https://images.unsplash.com/photo-1771434531234-84b14828a4ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMG1hdGVyaWFscyUyMHNhbXBsZXN8ZW58MXx8fHwxNzc0NzcwMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Design Studio',
      description: 'Material Library',
    },
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-black text-white pt-24 min-h-screen">
      {/* Header */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">OUR WORK</p>
            <h1 className="text-5xl md:text-7xl tracking-tight mb-6">Portfolio</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explore our collection of thoughtfully designed spaces across Kolkata
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 tracking-wider transition-all ${
                  selectedCategory === category.id
                    ? 'bg-white text-black'
                    : 'border border-gray-700 text-gray-400 hover:border-white hover:text-white'
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden aspect-[3/4] cursor-pointer"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-xl tracking-wider mb-1">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
