import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Heart, Star } from 'lucide-react';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "Elegant Wedding Celebration",
      category: "Wedding",
      image: project3,
      description: "A romantic wedding setup featuring white and gold balloon arrangements, creating a sophisticated atmosphere for Sarah & Mike's special day.",
      features: ["Balloon arch ceremony backdrop", "Table centerpieces", "Photo booth area", "Outdoor reception setup"],
      testimonial: "Absolutely stunning! The team transformed our venue into a fairytale.",
      client: "Sarah & Mike",
      rating: 5
    },
    {
      id: 2,
      title: "Magical Birthday Party",
      category: "Birthday",
      image: project2,
      description: "A vibrant 5th birthday celebration with colorful balloon displays, creating a wonderland for little Emma's princess-themed party.",
      features: ["Princess theme balloons", "Rainbow balloon arch", "Character-shaped balloons", "Interactive photo props"],
      testimonial: "Emma couldn't stop smiling! Perfect magical experience.",
      client: "The Johnson Family",
      rating: 5
    },
    {
      id: 3,
      title: "Corporate Grand Opening",
      category: "Corporate",
      image: project1,
      description: "Professional balloon installation for TechCorp's new office opening, incorporating company colors and branding elements.",
      features: ["Brand color matching", "Logo balloon displays", "Entrance arch", "Professional presentation"],
      testimonial: "Professional, on-time, and exactly what we envisioned.",
      client: "TechCorp Ltd",
      rating: 5
    }
  ];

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

  return (
    <section id="projects" ref={ref} className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-gradient-to-br from-balloon-pink/5 to-balloon-purple/5 blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-gradient-to-br from-balloon-blue/5 to-balloon-green/5 blur-3xl"></div>

      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <Badge variant="outline" className="px-4 py-2 text-sm font-medium border-primary/20">
              Our Portfolio
            </Badge>
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-4xl lg:text-5xl font-fredoka font-bold mb-6">
            Dreams We've
            <span className="text-gradient-primary"> Brought to Life</span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Take a look at some of our recent projects and see how we've transformed celebrations 
            across Coventry and the surrounding areas.
          </motion.p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div 
              key={project.id} 
              variants={itemVariants}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <Card className="group overflow-hidden border-0 card-shadow bg-card h-full">
                <div className="relative overflow-hidden">
                  <motion.img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 smooth-transition"
                  >
                    <div className="absolute bottom-4 left-4 right-4">
                      <Button 
                        size="sm" 
                        variant="secondary" 
                        className="w-full backdrop-blur-sm bg-white/90 hover:bg-white"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </motion.div>
                  <Badge 
                    className="absolute top-4 left-4 bg-primary text-white"
                  >
                    {project.category}
                  </Badge>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(project.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-balloon-yellow text-balloon-yellow" />
                    ))}
                  </div>

                  <h3 className="text-xl font-fredoka font-bold mb-3 group-hover:text-primary smooth-transition">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <ul className="space-y-1 mb-4 text-sm">
                    {project.features.slice(0, 2).map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-primary"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.div 
                    className="border-t pt-4"
                    initial={false}
                    animate={{ 
                      backgroundColor: hoveredProject === project.id ? 'hsl(var(--muted))' : 'transparent'
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">Client Feedback</span>
                    </div>
                    <blockquote className="text-sm italic text-muted-foreground mb-2">
                      "{project.testimonial}"
                    </blockquote>
                    <cite className="text-xs font-medium text-primary">
                      — {project.client}
                    </cite>
                  </motion.div>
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
            <h3 className="text-2xl font-fredoka font-bold mb-4">
              Ready to Create Your Own
              <span className="text-gradient-primary"> Magical Moment?</span>
            </h3>
            <p className="text-muted-foreground mb-6 text-lg">
              Let's discuss your celebration and create something truly spectacular together. 
              Every project is unique, just like your special occasion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="balloon-hover">
                Start Your Project
              </Button>
              <Button size="lg" variant="outline" className="card-hover">
                View Full Portfolio
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;