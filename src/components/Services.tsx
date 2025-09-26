import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  PartyPopper, 
  Heart, 
  GraduationCap, 
  Baby, 
  Gift, 
  Sparkles,
  ArrowRight,
  Check
} from 'lucide-react';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services = [
    {
      icon: PartyPopper,
      title: "Birthday Parties",
      description: "Make their special day unforgettable with colorful balloon arches, centerpieces, and themed decorations.",
      features: ["Custom balloon arches", "Number balloons", "Themed color schemes", "Photo backdrops"],
      gradient: "from-balloon-pink to-balloon-purple",
      price: "From £50"
    },
    {
      icon: Heart,
      title: "Weddings & Anniversaries",
      description: "Elegant balloon arrangements that add romance and sophistication to your most precious moments.",
      features: ["Bridal balloon bouquets", "Ceremony arches", "Reception centerpieces", "Romantic color palettes"],
      gradient: "from-balloon-purple to-balloon-blue",
      price: "From £150"
    },
    {
      icon: GraduationCap,
      title: "Graduations",
      description: "Celebrate academic achievements with sophisticated balloon displays in school colors.",
      features: ["School color themes", "Graduation cap balloons", "Achievement banners", "Photo opportunities"],
      gradient: "from-balloon-blue to-balloon-green",
      price: "From £75"
    },
    {
      icon: Baby,
      title: "Baby Showers",
      description: "Welcome new arrivals with gentle, beautiful balloon decorations in soft pastels.",
      features: ["Gender reveal setups", "Pastel color schemes", "Baby-themed shapes", "Shower backdrops"],
      gradient: "from-balloon-yellow to-balloon-pink",
      price: "From £60"
    },
    {
      icon: Gift,
      title: "Corporate Events",
      description: "Professional balloon displays for corporate celebrations, openings, and promotional events.",
      features: ["Brand color matching", "Logo balloon printing", "Grand opening displays", "Professional setup"],
      gradient: "from-balloon-orange to-balloon-yellow",
      price: "From £200"
    },
    {
      icon: Sparkles,
      title: "Custom Creations",
      description: "Unique balloon artistry tailored to your specific vision and celebration needs.",
      features: ["Bespoke designs", "Consultation included", "Any theme possible", "Premium materials"],
      gradient: "from-balloon-green to-balloon-blue",
      price: "Quote on request"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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

  return (
    <section id="services" ref={ref} className="py-20 lg:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-primary"></div>
        <div className="absolute top-40 right-16 w-16 h-16 rounded-full bg-secondary"></div>
        <div className="absolute bottom-32 left-20 w-24 h-24 rounded-full bg-accent"></div>
        <div className="absolute bottom-10 right-10 w-18 h-18 rounded-full bg-balloon-yellow"></div>
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
              Our Services
            </Badge>
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-4xl lg:text-5xl font-fredoka font-bold mb-6">
            Every Celebration
            <span className="text-gradient-primary"> Deserves Magic</span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From intimate gatherings to grand celebrations, we create stunning balloon decorations 
            that transform your vision into reality.
          </motion.p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="group h-full p-6 card-hover cursor-pointer border-0 card-gradient relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.gradient} opacity-10 rounded-full -translate-y-16 translate-x-16`}></div>
                
                <div className="relative z-10">
                  <motion.div 
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-r ${service.gradient} mb-6 group-hover:scale-110 smooth-transition`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  <h3 className="text-xl font-fredoka font-bold mb-3 group-hover:text-primary smooth-transition">
                    {service.title}
                  </h3>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-fredoka font-bold text-primary">
                      {service.price}
                    </span>
                    <Button variant="ghost" size="sm" className="group-hover:bg-primary group-hover:text-white smooth-transition">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 smooth-transition" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <Card className="card-gradient p-8 lg:p-12 max-w-3xl mx-auto border-0">
            <h3 className="text-2xl font-fredoka font-bold mb-4 text-gradient-primary">
              Not Sure What You Need?
            </h3>
            <p className="text-muted-foreground mb-6 text-lg">
              Let's chat about your celebration! We offer free consultations to help you choose 
              the perfect balloon decorations for your special event.
            </p>
            <Button size="lg" className="balloon-hover">
              <Sparkles className="w-5 h-5 mr-2" />
              Get Free Consultation
            </Button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;