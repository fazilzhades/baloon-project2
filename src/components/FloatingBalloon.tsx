import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface FloatingBalloonProps {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
  size?: 'sm' | 'md' | 'lg';
  opacity?: number;
  followScroll?: boolean;
  onPop?: () => void;
}

const FloatingBalloon = ({ 
  src, 
  alt, 
  className = '', 
  delay = 0, 
  size = 'md',
  opacity = 0.8,
  followScroll = false,
  onPop
}: FloatingBalloonProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isPopped, setIsPopped] = useState(false);

  useEffect(() => {
    if (followScroll) {
      const handleScroll = () => setScrollY(window.scrollY);
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [followScroll]);

  const handlePop = () => {
    setIsPopped(true);
    onPop?.();
  };

  const sizeClasses = {
    sm: 'w-16 h-20',
    md: 'w-24 h-30',
    lg: 'w-32 h-40'
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, -10, -15, 0],
      rotate: [0, 1, -1, 0.5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay
      }
    },
    hover: {
      scale: 1.2,
      y: -15,
      rotate: 5,
      transition: {
        duration: 0.3
      }
    },
    pop: {
      scale: [1, 1.5, 0],
      rotate: [0, 180, 360],
      opacity: [1, 1, 0],
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Calculate position based on scroll if followScroll is enabled
  const scrollTransform = followScroll 
    ? { y: scrollY * 0.1 } // Slower scroll speed to keep balloons more centered
    : {};

  return (
    <AnimatePresence>
      {!isPopped && (
        <motion.div
          className={`${followScroll ? 'fixed' : 'absolute'} ${sizeClasses[size]} ${className} cursor-pointer z-20 pointer-events-auto`}
          variants={floatingVariants}
          animate={isPopped ? "pop" : (isHovered ? "hover" : "animate")}
          exit="pop"
          style={{
            opacity: opacity,
            ...scrollTransform
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handlePop}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.95 }}
        >
          <img 
            src={src} 
            alt={alt} 
            className="w-full h-full object-contain drop-shadow-2xl balloon-hover filter brightness-100 contrast-110"
            style={{ filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.3))' }}
          />
          
          {/* Pop effect particles */}
          {isPopped && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-primary rounded-full"
                  initial={{ 
                    scale: 0, 
                    x: 0, 
                    y: 0 
                  }}
                  animate={{ 
                    scale: [0, 1, 0],
                    x: Math.cos((i * 60) * Math.PI / 180) * 40,
                    y: Math.sin((i * 60) * Math.PI / 180) * 40,
                    opacity: [1, 1, 0]
                  }}
                  transition={{ 
                    duration: 0.8,
                    ease: "easeOut"
                  }}
                />
              ))}
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingBalloon;