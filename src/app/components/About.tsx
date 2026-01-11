import { motion } from 'motion/react';
import { Award, Users, Lightbulb, Heart } from 'lucide-react';

export function About() {
  const stats = [
    { number: '250+', label: 'Projects Completed' },
    { number: '15+', label: 'Years Experience' },
    { number: '50+', label: 'Awards Won' },
    { number: '98%', label: 'Client Satisfaction' },
  ];

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for perfection in every detail of our designs.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with clients to bring their vision to life.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace cutting-edge design trends and technologies.',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Every project is crafted with dedication and love.',
    },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase mb-4 text-amber-600">
              About Aurora
            </p>
            <h2 className="text-4xl md:text-6xl mb-6">
              Designing Dreams Since 2010
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Aurora Interior Design is an award-winning studio specializing in
              creating bespoke residential and commercial spaces. Our philosophy
              centers on the belief that great design should be both beautiful
              and functional.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Led by a team of internationally recognized designers, we've
              transformed hundreds of spaces into extraordinary environments
              that reflect our clients' unique personalities and lifestyles.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 text-center"
              >
                <div className="text-4xl md:text-5xl mb-2 text-amber-600">
                  {stat.number}
                </div>
                <div className="text-sm tracking-wide text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-4xl mb-4">Our Values</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The principles that guide every project we undertake
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6">
                  <Icon className="text-amber-600" size={28} />
                </div>
                <h4 className="text-xl mb-3">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
