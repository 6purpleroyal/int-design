import { motion } from 'motion/react';
import { Home, Building2, Palette, Ruler, ShoppingBag, PenTool } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Home,
      title: 'Residential Design',
      description:
        'Complete home design services from concept to completion, creating personalized living spaces that reflect your lifestyle.',
    },
    {
      icon: Building2,
      title: 'Commercial Design',
      description:
        'Professional office and retail space design that enhances productivity and creates memorable brand experiences.',
    },
    {
      icon: Palette,
      title: 'Color Consultation',
      description:
        'Expert guidance on color schemes and palettes that create the perfect mood and atmosphere for your space.',
    },
    {
      icon: Ruler,
      title: 'Space Planning',
      description:
        'Strategic layout design that maximizes functionality and flow while maintaining aesthetic appeal.',
    },
    {
      icon: ShoppingBag,
      title: 'FF&E Procurement',
      description:
        'Sourcing and procurement of furniture, fixtures, and equipment from the finest manufacturers worldwide.',
    },
    {
      icon: PenTool,
      title: 'Custom Design',
      description:
        'Bespoke furniture and fixture design tailored to your specific needs and aesthetic preferences.',
    },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase mb-4 text-amber-600">
            What We Offer
          </p>
          <h2 className="text-4xl md:text-6xl mb-6">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive interior design solutions tailored to your unique
            needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-8 bg-gray-50 hover:bg-gray-900 transition-colors duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-600 group-hover:bg-amber-500 rounded-full mb-6 transition-colors duration-300">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl mb-4 group-hover:text-white transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-300 leading-relaxed transition-colors duration-300">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 bg-gray-50 p-12 md:p-16"
        >
          <h3 className="text-3xl md:text-4xl text-center mb-12">
            Our Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', description: 'Understanding your vision and requirements' },
              { step: '02', title: 'Concept', description: 'Developing initial design concepts and mood boards' },
              { step: '03', title: 'Design', description: 'Creating detailed plans and 3D visualizations' },
              { step: '04', title: 'Execution', description: 'Bringing the design to life with precision' },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl text-amber-600 mb-4 opacity-50">
                  {phase.step}
                </div>
                <h4 className="text-xl mb-2">{phase.title}</h4>
                <p className="text-gray-600">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
