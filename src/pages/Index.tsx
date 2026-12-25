
import Hero from '@/components/Hero';
import Seo from '@/components/Seo';
import ProjectCard from '@/components/ProjectCard';
import TestimonialsRail from '@/components/TestimonialsRail';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { educationData } from '@/data/educationData';
import { projects } from '@/data/projectsData';
import { academicProjects } from '@/data/academicProjectsData';
import { hackathonProjects } from '@/data/hackathonProjectsData';
import cheerpjImage from '@/assets/hackathon/cheerpj.webp';

const SectionWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className={`py-16 md:py-20 ${className}`}
    >
        {children}
    </motion.section>
);

const SectionHeader = ({ title }: { title: string }) => (
    <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
        <div className="w-20 h-1 bg-primary mx-auto mt-2"></div>
    </div>
);

const Index = () => {
  const featuredProjectTitles = [
    'Leeds Crime Patterns: A Comparative Analysis of Student Areas',
    'A/B Testing Analysis: Mutual Fund Risk Label Impact',
    'CheerpJ 2025',
  ];
  
  const academicFeatured = academicProjects
    .filter(p => featuredProjectTitles.includes(p.title))
    .map(p => ({ title: p.title, description: p.overview || '', tools: p.tools, imageUrl: p.image, githubUrl: p.githubUrl }));
  const portfolioFeatured = projects
    .filter(p => featuredProjectTitles.includes(p.title));
  const hackathonFeatured = hackathonProjects
    .filter(p => featuredProjectTitles.includes(p.title))
    .map(p => ({ title: p.title, description: p.description, tools: [] as string[], imageUrl: cheerpjImage, githubUrl: p.githubUrl }));
  const featuredProjects = [...academicFeatured, ...portfolioFeatured, ...hackathonFeatured];
  return (
    <div>
      <Seo
        path="/"
        description="Krithik Sharan S A - a data analyst turning complex data into clear, actionable insight. Explore his experience, projects, education and certifications."
      />
      <Hero />
      
      <SectionWrapper className="bg-card/20">
        <div className="container mx-auto px-4">
            <SectionHeader title="About Me" />
            <div className="max-w-3xl mx-auto text-center text-lg text-foreground/80 space-y-4 mb-8">
                <p>
                    Hello! I'm Krithik Sharan, a passionate Data Analyst with 2+ years of expertise in transforming complex data into actionable insights.
                </p>
                <p>
                    With a strong background in statistical analysis, data visualization, and machine learning, I help organizations make data-driven decisions that drive growth and innovation.
                </p>
            </div>
            <div className="text-center">
                <RouterLink to="/about">
                    <Button variant="secondary">
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </RouterLink>
            </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="container mx-auto px-4">
            <SectionHeader title="Latest Experience" />
            <div className="max-w-3xl mx-auto text-center text-lg text-foreground/80 space-y-6 mb-8">
                <div>
                  <h3 className="text-2xl font-semibold text-primary">Market Research Analyst</h3>
                  <p className="font-medium text-xl">INOOKEY - Birmingham, United Kingdom | January 2026 - Present</p>
                  <p>
                    Automating data collection with Python and n8n, and building Power BI and Tableau dashboards for sales, marketing and leadership teams.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-primary">Student Consultant</h3>
                  <p className="font-medium text-xl">Aevum Foundry AI | August 2026 - September 2026</p>
                  <p>
                    Led product development on a privacy-first assistive communication concept, from an open brief to the final client pitch.
                  </p>
                </div>
            </div>
            <div className="text-center">
                <RouterLink to="/experience">
                    <Button variant="secondary">
                        View All Experience <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </RouterLink>
            </div>
        </div>
      </SectionWrapper>
      
      <SectionWrapper className="bg-card/20">
        <div className="container mx-auto px-4">
            <SectionHeader title="Education" />
            <div className="max-w-3xl mx-auto text-lg text-foreground/80 space-y-8 mb-8">
              {educationData.slice(0, 2).map((edu, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-xl font-semibold text-primary">{edu.institution}</h3>
                  <p className="font-medium text-foreground/70">{edu.location}</p>
                  <p className="font-medium">{edu.degree}</p>
                  <p className="text-foreground/80">{edu.grade}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
                <RouterLink to="/education">
                    <Button variant="secondary">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </RouterLink>
            </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
          <div className="container mx-auto px-4">
            <SectionHeader title="Featured Projects" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
            <div className="text-center">
              <RouterLink to="/portfolio">
                <Button variant="secondary">
                  View Full Portfolio <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </RouterLink>
            </div>
          </div>
      </SectionWrapper>

      <SectionWrapper className="bg-card/20">
        <SectionHeader title="What People Say" />
        <TestimonialsRail />
      </SectionWrapper>

      <SectionWrapper>
        <div className="container mx-auto px-4 text-center">
            <SectionHeader title="Get In Touch" />
            <p className="max-w-2xl mx-auto text-lg text-foreground/80 mb-8">
                I'm always open to discussing new projects and opportunities. Let's connect!
            </p>
            <RouterLink to="/contact">
                <Button size="lg">Contact Me</Button>
            </RouterLink>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Index;
