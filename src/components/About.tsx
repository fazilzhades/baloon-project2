import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Smile, Users, Trophy, MapPin } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  const features = [
    {
      icon: Smile,
      title: "Joyful Celebrations",
      description: "We specialize in creating magical moments that bring smiles and lasting memories to your special occasions."
    },
    {
      icon: Users,
      title: "Personal Touch",
      description: "Every decoration is crafted with love and attention to detail, tailored to your unique vision and style."
    },
    {
      icon: Trophy,
      title: "Award Winning",
      description: "Recognized as Coventry's leading balloon decoration service with countless satisfied customers."
    },
    {
      icon: MapPin,
      title: "Local Experts",
      description: "Proudly serving Coventry and surrounding areas with reliable, professional balloon artistry services."
    }
  ];

  return (
    <section id="about" ref={ref} className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-balloon-pink/10 blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-balloon-purple/10 blur-3xl"></div>
      
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm uppercase tracking-wider">
              About Us
            </span>
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-4xl lg:text-5xl font-fredoka font-bold mb-6">
            Creating Magic with
            <span className="text-gradient-primary"> Every Balloon</span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            At Balloons and Dreams, we believe every celebration deserves to be extraordinary. 
            Based in Coventry, we've been transforming ordinary spaces into wonderlands of color and joy, 
            one balloon at a time.
          </motion.p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center group"
            >
              <motion.div 
                className="inline-flex items-center justify-center w-16 h-16 rounded-full balloon-gradient mb-6 group-hover:scale-110 smooth-transition"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <feature.icon className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-xl font-fredoka font-semibold mb-3 group-hover:text-primary smooth-transition">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-20 text-center"
        >
          <div className="card-gradient rounded-3xl p-8 lg:p-12 card-shadow max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-fredoka font-bold mb-4 text-gradient-primary">
              Our Promise to You
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              We're not just decorators – we're dream weavers. Every balloon we inflate carries our commitment 
              to excellence, creativity, and making your celebration absolutely unforgettable.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-fredoka font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Satisfaction Guaranteed</div>
              </div>
              <div>
                <div className="text-2xl font-fredoka font-bold text-secondary">24/7</div>
                <div className="text-sm text-muted-foreground">Customer Support</div>
              </div>
              <div>
                <div className="text-2xl font-fredoka font-bold text-accent">Same Day</div>
                <div className="text-sm text-muted-foreground">Service Available</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;