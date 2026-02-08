import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: '#', color: '#E1306C' },
    { icon: Facebook, href: '#', color: '#1877F2' },
    { icon: Linkedin, href: '#', color: '#0A66C2' },
    { icon: Twitter, href: '#', color: '#1DA1F2' },
  ];

  return (
    <footer id="contact" className="bg-[#0A1E40] text-white pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <img
                src="https://i.postimg.cc/d3fBrx39/Whats-App-Image-2026-02-08-at-11-48-28-AM.jpg"
                alt="Guram Traders Logo"
                className="w-16 h-16 rounded-full object-cover border-2 border-[#DAA520]"
              />
              <div className="flex flex-col">
                <span className="font-bold text-2xl tracking-wider text-white">GURAM</span>
                <span className="text-sm font-semibold tracking-widest text-[#DAA520]">TRADERS</span>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-sm">
              {t('footer', 'company_desc')}
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="p-2 bg-white/10 rounded-full hover:bg-white transition-colors group"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon
                    size={20}
                    className="text-white group-hover:text-[#0A1E40] transition-colors"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Locations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-[#DAA520] relative inline-block">
              {t('footer', 'locations')}
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#DAA520]" />
            </h3>

            <div className="space-y-4">
              <div className="group">
                <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                  <MapPin size={16} className="text-[#DAA520]" />
                  {t('footer', 'registered_office')}
                </h4>
                <p className="text-gray-300 text-sm ml-6 group-hover:text-white transition-colors">
                  Flat No 5, 2nd Floor, Malaprabha Block,<br />
                  National Games Housing Complex,<br />
                  Koramangala, Bangalore - 560047
                </p>
              </div>

              <div className="group">
                <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                  <MapPin size={16} className="text-[#DAA520]" />
                  {t('footer', 'branch_address')}
                </h4>
                <p className="text-gray-300 text-sm ml-6 group-hover:text-white transition-colors">
                  No 257, 1st Floor, 3rd Main,<br />
                  Chamaraja Pet, Bangalore - 18
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-[#DAA520] relative inline-block">
              {t('footer', 'contact_us')}
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#DAA520]" />
            </h3>

            <div className="space-y-4">
              <motion.a
                href="tel:9900216699"
                className="flex items-center gap-4 text-gray-300 hover:text-[#DAA520] transition-colors group"
                whileHover={{ x: 10 }}
              >
                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-[#DAA520]/10 transition-colors">
                  <Phone size={20} className="text-[#DAA520]" />
                </div>
                <span className="font-medium tracking-wide">9900216699</span>
              </motion.a>

              <motion.a
                href="tel:9900109988"
                className="flex items-center gap-4 text-gray-300 hover:text-[#DAA520] transition-colors group"
                whileHover={{ x: 10 }}
              >
                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-[#DAA520]/10 transition-colors">
                  <Phone size={20} className="text-[#DAA520]" />
                </div>
                <span className="font-medium tracking-wide">9900109988</span>
              </motion.a>

              <motion.a
                href="mailto:guramtraders1@gmail.com"
                className="flex items-center gap-4 text-gray-300 hover:text-[#DAA520] transition-colors group"
                whileHover={{ x: 10 }}
              >
                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-[#DAA520]/10 transition-colors">
                  <Mail size={20} className="text-[#DAA520]" />
                </div>
                <span className="font-medium tracking-wide">guramtraders1@gmail.com</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-8 border-t border-white/10 text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p>
            {t('footer', 'rights').replace('2024', currentYear.toString())}
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
