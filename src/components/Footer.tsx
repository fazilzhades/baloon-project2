import { motion } from 'framer-motion';
import { Heart, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import FloatingBalloon from './FloatingBalloon';
import balloonPink from '@/assets/balloon-pink-transparent.png';
import balloonBlue from '@/assets/balloon-blue-transparent.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-background via-muted/20 to-background border-t border-border/50 overflow-hidden">
      {/* Footer Floating Balloons */}
      <FloatingBalloon 
        src={balloonPink} 
        alt="Pink balloon" 
        className="top-10 right-20" 
        size="sm"
        delay={1}
        opacity={0.3}
      />
      <FloatingBalloon 
        src={balloonBlue} 
        alt="Blue balloon" 
        className="bottom-20 left-16" 
        size="sm"
        delay={2}
        opacity={0.3}
      />

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <motion.div 
              className="flex items-center space-x-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-10 h-10 rounded-full balloon-gradient flex items-center justify-center">
                <span className="text-white font-fredoka font-bold text-lg">B&D</span>
              </div>
              <h3 className="text-2xl font-fredoka font-bold text-gradient-primary">
                Balloons & Dreams
              </h3>
            </motion.div>

            <motion.p 
              className="text-muted-foreground mb-6 max-w-md leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Transforming celebrations across Coventry and the surrounding areas with beautiful, 
              professional balloon decorations. Every event deserves to be magical.
            </motion.p>

            <motion.div 
              className="flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="text-sm text-muted-foreground">Follow us:</span>
              <div className="flex gap-3">
                {[Instagram, Facebook, Twitter].map((Icon, index) => (
                  <motion.div
                    key={index}
                    className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white smooth-transition"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.h4 
              className="font-fredoka font-semibold text-lg mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Quick Links
            </motion.h4>
            <motion.ul 
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {['Home', 'About Us', 'Services', 'Portfolio', 'Contact', 'FAQ'].map((link, index) => (
                <li key={index}>
                  <a 
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-muted-foreground hover:text-primary smooth-transition text-sm cursor-pointer"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Contact Info */}
          <div>
            <motion.h4 
              className="font-fredoka font-semibold text-lg mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              Get In Touch
            </motion.h4>
            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Coventry, West Midlands</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">+44 (0) 24 7XXX XXXX</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">hello@balloonsanddreams.co.uk</span>
              </div>
            </motion.div>

            <motion.div 
              className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <p className="text-xs text-primary font-medium mb-1">Business Hours</p>
              <p className="text-xs text-muted-foreground">Mon-Sat: 9AM-7PM</p>
              <p className="text-xs text-muted-foreground">Sunday: By appointment</p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div 
          className="border-t border-border/50 mt-12 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© {currentYear} Balloons & Dreams. Made with</span>
              <Heart className="w-4 h-4 text-primary fill-current" />
              <span>in Coventry</span>
            </div>
            
            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <a href="#privacy" className="hover:text-primary smooth-transition">Privacy Policy</a>
              <a href="#terms" className="hover:text-primary smooth-transition">Terms of Service</a>
              <a href="#cookies" className="hover:text-primary smooth-transition">Cookie Policy</a>
            </div>
          </div>

          <motion.div 
            className="text-center mt-6 pt-6 border-t border-border/30"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <p className="text-xs text-muted-foreground italic">
              "Every celebration deserves to be extraordinary. Let us help make your dreams float."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;