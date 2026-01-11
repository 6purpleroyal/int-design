import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  year: string;
  location: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Modern Minimalist Haven',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NjgwOTIyMzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description:
      'A stunning minimalist living space that embodies simplicity and elegance. Clean lines and neutral tones create a serene atmosphere.',
    year: '2025',
    location: 'Los Angeles, CA',
  },
  {
    id: 2,
    title: 'Elegant Bedroom Suite',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1594296220371-a34da13ff6d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmVkcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc2ODEzMjMzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description:
      'A luxurious bedroom retreat featuring warm tones and sophisticated textures. The perfect blend of comfort and style.',
    year: '2025',
    location: 'New York, NY',
  },
  {
    id: 3,
    title: 'Contemporary Kitchen',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1682888813795-192fca4a10d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwZGVzaWdufGVufDF8fHx8MTc2ODA0NjM2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description:
      'A sleek, modern kitchen design with state-of-the-art appliances and a stunning marble island. Form meets function beautifully.',
    year: '2024',
    location: 'Miami, FL',
  },
  {
    id: 4,
    title: 'Executive Office Space',
    category: 'Commercial',
    image:
      'https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBvZmZpY2UlMjBzcGFjZXxlbnwxfHx8fDE3NjgxMzcwMDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description:
      'A sophisticated office environment designed to inspire productivity and creativity. Modern aesthetics with ergonomic considerations.',
    year: '2024',
    location: 'San Francisco, CA',
  },
  {
    id: 5,
    title: 'Luxury Spa Bathroom',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1625578324458-a106197ff141?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXRocm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc2ODA0NDY5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description:
      'A spa-like bathroom sanctuary featuring premium finishes and serene design. An oasis of relaxation and luxury.',
    year: '2024',
    location: 'Beverly Hills, CA',
  },
  {
    id: 6,
    title: 'Modern Luxury Living',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1668089677938-b52086753f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwxfHx8fDE3NjgxMzcwMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description:
      'A contemporary living room showcasing bold architectural elements and curated furniture pieces. Sophistication at its finest.',
    year: '2024',
    location: 'Chicago, IL',
  },
];

export function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Residential', 'Commercial'];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase mb-4 text-amber-600">
            Our Portfolio
          </p>
          <h2 className="text-4xl md:text-6xl mb-6">Featured Projects</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated collection of award-winning interior
            design projects
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 text-sm tracking-wide transition-all ${
                filter === category
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5] mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-sm tracking-wide mb-2">View Project</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs tracking-wider uppercase text-amber-600 mb-2">
                  {project.category}
                </p>
                <h3 className="text-xl mb-1">{project.title}</h3>
                <p className="text-sm text-gray-600">{project.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
              >
                <X size={24} />
              </button>

              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-[400px] object-cover"
              />

              <div className="p-8 md:p-12">
                <p className="text-xs tracking-wider uppercase text-amber-600 mb-4">
                  {selectedProject.category}
                </p>
                <h3 className="text-3xl md:text-4xl mb-4">
                  {selectedProject.title}
                </h3>
                <div className="flex gap-8 mb-6 text-sm text-gray-600">
                  <div>
                    <span className="block text-xs uppercase tracking-wide mb-1">
                      Year
                    </span>
                    {selectedProject.year}
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wide mb-1">
                      Location
                    </span>
                    {selectedProject.location}
                  </div>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
