
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import Seo from '@/components/Seo';

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32">
      <Seo
        title="Contact"
        description="Get in touch with Krithik Sharan - data analyst based in Leeds, England. Open to projects, collaboration and opportunities."
      />
      <div className="container mx-auto px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold">Get In Touch</h1>
          <div className="w-20 h-1 bg-primary mx-auto mt-2"></div>
          <p className="max-w-2xl mx-auto mt-6 text-lg text-foreground/80">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Feel free to reach out!
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a href="tel:+447818568491" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon"><Phone /></Button>
            </a>
            <a href="mailto:krithiksharan13@gmail.com" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon"><Mail /></Button>
            </a>
            <a href="https://github.com/krithiksharan13" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon"><Github /></Button>
            </a>
            <a href="https://www.linkedin.com/in/krithiksharan" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon"><Linkedin /></Button>
            </a>
          </div>

          <div className="mt-12">
            {/* ContactForm is parked until its Supabase backend is restored. */}
            <Button asChild size="lg">
              <a href="mailto:krithiksharan13@gmail.com">
                <Mail className="mr-2 h-5 w-5" /> Email me
              </a>
            </Button>
            <p className="mt-3 text-sm text-foreground/60 select-all">krithiksharan13@gmail.com</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
