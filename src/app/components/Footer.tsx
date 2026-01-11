import { Instagram, Facebook, Twitter, Linkedin, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gray-900 text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl mb-4 tracking-wider">AURORA</h3>
            <p className="text-gray-400 leading-relaxed">
              Creating timeless interior spaces that inspire and transform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Projects', 'About', 'Services', 'Contact'].map(
                (item) => (
                  <li key={item}>
                    <button
                      onClick={() => {
                        const element = document.getElementById(
                          item.toLowerCase()
                        );
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        } else if (item === 'Home') {
                          scrollToTop();
                        }
                      }}
                      className="text-gray-400 hover:text-amber-600 transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm tracking-wider uppercase mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Residential Design</li>
              <li>Commercial Design</li>
              <li>Space Planning</li>
              <li>Color Consultation</li>
              <li>Custom Design</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm tracking-wider uppercase mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm">
              Subscribe to receive design tips and updates.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing!');
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="Your email"
                required
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 focus:border-amber-600 focus:outline-none text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 transition-colors"
              >
                →
              </button>
            </form>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 hover:bg-amber-600 flex items-center justify-center transition-colors duration-300"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>

          <div className="text-sm text-gray-400">
            © 2026 Aurora Interior Design. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-gray-800 hover:bg-amber-600 flex items-center justify-center transition-colors duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
