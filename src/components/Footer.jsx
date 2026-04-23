import React from 'react';
import { Link } from 'react-router-dom';
import { FaGlobeAfrica, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from 'react-icons/fa';
import { Mail, Phone, MapPin, Clock, ChevronRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' }
  ];

  const resources = [
    { name: 'Scholarships', path: '/services#scholarship' },
    { name: 'Visa Guide', path: '/services#visa' },
    { name: 'IELTS Prep', path: '/blog' },
    { name: 'Study Abroad Guide', path: '/guide' },
    { name: 'FAQ', path: '/faq' }
  ];

  const destinations = [
    { name: 'USA', path: '/destinations#usa' },
    { name: 'UK', path: '/destinations#uk' },
    { name: 'Canada', path: '/destinations#canada' },
    { name: 'Australia', path: '/destinations#australia' },
    { name: 'Germany', path: '/destinations#germany' }
  ];

  const socialLinks = [
    { icon: FaFacebookF, name: 'Facebook', url: '#', color: 'hover:bg-blue-600' },
    { icon: FaTwitter, name: 'Twitter', url: '#', color: 'hover:bg-sky-500' },
    { icon: FaLinkedinIn, name: 'LinkedIn', url: '#', color: 'hover:bg-indigo-700' },
    { icon: FaInstagram, name: 'Instagram', url: '#', color: 'hover:bg-pink-600' },
    { icon: FaYoutube, name: 'YouTube', url: '#', color: 'hover:bg-red-600' }
  ];

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white pt-16 pb-8 px-4 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative">
                <FaGlobeAfrica className="h-8 w-8 text-indigo-400" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                GlobalStudy
              </span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Empowering students to achieve their global education dreams since 2010. 
              Your trusted partner for studying abroad.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  aria-label={social.name}
                  className={`p-2 bg-slate-800 rounded-lg ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg group`}
                >
                  <social.icon className={`h-4 w-4 text-slate-400 group-hover:text-white transition-colors`} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white relative inline-block">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.path}
                    className="text-slate-400 hover:text-indigo-400 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white relative inline-block">
              Resources
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              {resources.map((resource, idx) => (
                <li key={idx}>
                  <Link 
                    to={resource.path}
                    className="text-slate-400 hover:text-indigo-400 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    <span>{resource.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white relative inline-block">
              Top Destinations
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              {destinations.map((destination, idx) => (
                <li key={idx}>
                  <Link 
                    to={destination.path}
                    className="text-slate-400 hover:text-indigo-400 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    <span>{destination.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white relative inline-block">
              Get in Touch
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="h-5 w-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                <span>123 Education Street, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="h-5 w-5 text-indigo-400 flex-shrink-0" />
                <a href="tel:+15551234567" className="hover:text-indigo-400 transition">+1 (555) 123-4567</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="h-5 w-5 text-indigo-400 flex-shrink-0" />
                <a href="mailto:info@globalstudy.com" className="hover:text-indigo-400 transition">info@globalstudy.com</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Clock className="h-5 w-5 text-indigo-400 flex-shrink-0" />
                <span>Mon-Fri: 9am - 6pm EST</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-slate-400 text-sm">Get the latest updates on scholarships, deadlines, and study abroad tips.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              &copy; {currentYear} GlobalStudy. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy" className="text-slate-400 hover:text-indigo-400 transition">Privacy Policy</Link>
              <Link to="/terms" className="text-slate-400 hover:text-indigo-400 transition">Terms of Service</Link>
              <Link to="/cookies" className="text-slate-400 hover:text-indigo-400 transition">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer;