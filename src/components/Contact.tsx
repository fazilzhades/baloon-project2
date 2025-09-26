import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  Heart,
  MessageSquare,
  Star
} from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Studio",
      details: "Coventry, West Midlands",
      subDetails: "Serving Coventry & surrounding areas",
      color: "text-primary"
    },
    {
      icon: Phone,
      title: "Call Us Today",
      details: "+44 (0) 24 7XXX XXXX",
      subDetails: "Mon-Sat: 9AM-7PM",
      color: "text-secondary"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: "hello@balloonsanddreams.co.uk",
      subDetails: "Quick response guaranteed",
      color: "text-accent"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Flexible Scheduling",
      subDetails: "Evening & weekend available",
      color: "text-balloon-yellow"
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="contact" ref={ref} className="py-20 lg:py-32 bg-muted/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-balloon-pink/10 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-56 h-56 rounded-full bg-balloon-purple/10 blur-3xl"></div>

      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <Badge variant="outline" className="px-4 py-2 text-sm font-medium border-primary/20">
              Get In Touch
            </Badge>
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-4xl lg:text-5xl font-fredoka font-bold mb-6">
            Let's Plan Your
            <span className="text-gradient-primary"> Perfect Celebration</span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your special occasion? Get in touch for a free consultation 
            and let's create something magical together.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Information */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-1"
          >
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="p-6 card-hover border-0 card-gradient group">
                    <div className="flex items-start gap-4">
                      <motion.div 
                        className={`flex-shrink-0 w-12 h-12 rounded-xl bg-background flex items-center justify-center ${info.color} group-hover:scale-110 smooth-transition`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <info.icon className="w-6 h-6" />
                      </motion.div>
                      <div>
                        <h3 className="font-fredoka font-semibold text-lg mb-1">{info.title}</h3>
                        <p className="text-foreground font-medium">{info.details}</p>
                        <p className="text-muted-foreground text-sm">{info.subDetails}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="mt-8">
              <Card className="p-6 border-0 card-gradient">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-balloon-yellow text-balloon-yellow" />
                    ))}
                  </div>
                  <h4 className="font-fredoka font-bold text-lg mb-2">5-Star Service</h4>
                  <p className="text-muted-foreground text-sm mb-4">
                    Rated excellent by over 500 happy customers across Coventry
                  </p>
                  <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      <span>500+ Events</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" />
                      <span>Fast Response</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-2"
          >
            <Card className="p-8 lg:p-10 border-0 card-gradient">
              <motion.div variants={itemVariants} className="mb-6">
                <h3 className="text-2xl font-fredoka font-bold mb-2">Get Your Free Quote</h3>
                <p className="text-muted-foreground">
                  Tell us about your celebration and we'll create a custom quote for you within 24 hours.
                </p>
              </motion.div>

              <form className="space-y-6">
                <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name *</label>
                    <Input placeholder="Enter your full name" className="smooth-transition focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number *</label>
                    <Input placeholder="Your contact number" className="smooth-transition focus:ring-2 focus:ring-primary/20" />
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium mb-2">Email Address *</label>
                  <Input type="email" placeholder="your@email.com" className="smooth-transition focus:ring-2 focus:ring-primary/20" />
                </motion.div>

                <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Event Type</label>
                    <select className="w-full p-3 rounded-lg border border-input bg-background smooth-transition focus:ring-2 focus:ring-primary/20">
                      <option value="">Select event type</option>
                      <option value="birthday">Birthday Party</option>
                      <option value="wedding">Wedding</option>
                      <option value="baby-shower">Baby Shower</option>
                      <option value="graduation">Graduation</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Event Date</label>
                    <Input type="date" className="smooth-transition focus:ring-2 focus:ring-primary/20" />
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium mb-2">Tell us about your celebration</label>
                  <Textarea 
                    placeholder="Describe your event, preferred colors, themes, number of guests, and any special requirements..."
                    rows={5}
                    className="smooth-transition focus:ring-2 focus:ring-primary/20 resize-none"
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Button type="submit" size="lg" className="w-full balloon-hover group">
                    <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 smooth-transition" />
                    Send My Quote Request
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-3">
                    We'll respond within 24 hours with your personalized quote and suggestions.
                  </p>
                </motion.div>
              </form>
            </Card>
          </motion.div>
        </div>

        {/* Emergency Contact Banner */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-16 text-center"
        >
          <Card className="card-gradient p-6 lg:p-8 max-w-4xl mx-auto border-0">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h4 className="font-fredoka font-bold text-xl mb-2 text-gradient-primary">
                  Last Minute Emergency?
                </h4>
                <p className="text-muted-foreground">
                  Need balloon decorations urgently? We offer same-day service for emergency celebrations in Coventry.
                </p>
              </div>
              <Button size="lg" variant="secondary" className="balloon-hover flex-shrink-0">
                <Phone className="w-5 h-5 mr-2" />
                Call for Emergency Service
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;