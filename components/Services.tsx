import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Monitor, TrendingUp } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: '01',
    title: 'Art Direction',
    description: 'Defining the visual soul of your brand through photography, typography, and motion.',
    icon: 'pen'
  },
  {
    id: '02',
    title: 'Digital Development',
    description: 'Bespoke coding. No templates. We build performant, accessible, and stunning web experiences.',
    icon: 'monitor'
  },
  {
    id: '03',
    title: 'Brand Strategy',
    description: 'Positioning your voice in a crowded market to ensure you are not just heard, but listened to.',
    icon: 'trend'
  }
];

const getIcon = (iconName: string) => {
  switch(iconName) {
    case 'pen': return <PenTool size={32} strokeWidth={1} />;
    case 'monitor': return <Monitor size={32} strokeWidth={1} />;
    case 'trend': return <TrendingUp size={32} strokeWidth={1} />;
    default: return null;
  }
}

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-rich-black text-porcelain">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-24">
          <h2 className="text-4xl md:text-6xl font-sans font-bold mb-6">Our Expertise</h2>
          <div className="w-24 h-1 bg-champagne"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-12">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group cursor-default"
            >
              <div className="mb-8 text-champagne opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed group-hover:text-white transition-colors duration-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;