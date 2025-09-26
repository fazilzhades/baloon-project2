import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, Heart, Gift } from 'lucide-react';
import heroBalloons from '@/assets/hero-balloons.png';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden hero-gradient">

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <Sparkles className="text-balloon-yellow w-6 h-6" />
              <span className="text-sm font-medium text-foreground/80 uppercase tracking-wider">
                Coventry's Premier Balloon Artists
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-5xl lg:text-7xl font-fredoka font-bold mb-6 leading-tight"
            >
              <span className="text-gradient-primary">Balloons</span>
              <br />
              <span className="text-white">& Dreams</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg lg:text-xl text-white/90 mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Transform your celebrations into magical moments with our stunning balloon decorations. 
              From intimate gatherings to grand events, we bring dreams to life.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button size="lg" variant="secondary" className="balloon-hover group">
                <Gift className="mr-2 w-5 h-5 group-hover:rotate-12 smooth-transition" />
                View Our Work
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 balloon-hover">
                <Heart className="mr-2 w-5 h-5" />
                Get Free Quote
              </Button>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-white/70"
            >
              <div className="text-center">
                <div className="text-2xl font-fredoka font-bold text-white">500+</div>
                <div className="text-sm">Happy Events</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-fredoka font-bold text-white">5+</div>
                <div className="text-sm">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-fredoka font-bold text-white">Coventry</div>
                <div className="text-sm">& Surrounding Areas</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative"
          >
            <div className="relative">
              <motion.img 
                src={heroBalloons}
                alt="Beautiful balloon arrangements"
                className="w-full max-w-lg mx-auto drop-shadow-2xl"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 1, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent rounded-lg"></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;