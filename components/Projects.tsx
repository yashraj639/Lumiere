import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '01',
    title: 'Vogue Italia',
    category: 'Editorial Redesign',
    year: '2024',
    description: 'A complete digital overhaul for the iconic fashion magazine, focusing on typographic hierarchy and immersive imagery.',
    imageUrl: 'https://picsum.photos/1920/1080?random=1'
  },
  {
    id: '02',
    title: 'Aesop Digital',
    category: 'E-Commerce Experience',
    year: '2023',
    description: 'Translating the sensory experience of Aesop stores into a fluid, calming digital storefront.',
    imageUrl: 'https://picsum.photos/1920/1080?random=2'
  },
  {
    id: '03',
    title: 'Tesla Dashboard',
    category: 'HMI Interface',
    year: '2024',
    description: 'Minimalist control systems design for the next generation of autonomous vehicles.',
    imageUrl: 'https://picsum.photos/1920/1080?random=3'
  }
];

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <div className="w-full relative group overflow-hidden border-b border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-2 h-[60vh] md:h-[80vh]">
        
        {/* Text Section (Alternates) */}
        <div className={`p-12 md:p-24 flex flex-col justify-center bg-porcelain z-10 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">
              {project.id} / {project.category} — {project.year}
            </span>
            <h3 className="text-4xl md:text-6xl font-sans font-bold text-rich-black mb-8 group-hover:translate-x-4 transition-transform duration-500 ease-out uppercase">
              {project.title}
            </h3>
            <p className="text-lg text-gray-600 font-serif leading-relaxed max-w-md">
              {project.description}
            </p>
            <div className="mt-12">
               <button className="text-sm uppercase tracking-widest border-b border-rich-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-colors">
                 View Case Study
               </button>
            </div>
          </motion.div>
        </div>

        {/* Image Section */}
        <div className={`relative overflow-hidden ${index % 2 === 1 ? 'md:order-1' : ''}`}>
           <motion.div
             className="w-full h-full"
             whileHover={{ scale: 1.05 }}
             transition={{ duration: 1.5, ease: "easeOut" }}
           >
             <img 
               src={project.imageUrl} 
               alt={project.title} 
               className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
             />
             <div className="absolute inset-0 bg-rich-black/10 group-hover:bg-transparent transition-colors duration-500" />
           </motion.div>
        </div>

      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="bg-porcelain">
      <div className="py-24 px-6 md:px-12 border-b border-gray-300">
         <motion.h2 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-sm md:text-base uppercase tracking-[0.2em] text-gray-500"
         >
           Selected Works (2023-2024)
         </motion.h2>
      </div>
      <div>
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;