import React from 'react';
import { motion } from 'framer-motion';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote: "Lumière didn't just redesign our site; they redefined how the world sees us. The attention to detail is bordering on obsessive.",
    author: "Elena Fisher",
    role: "CMO",
    company: "Aurum Luxury Goods"
  },
  {
    id: 't2',
    quote: "Working with them was a breath of fresh air. No jargon, no fluff. Just pure, unadulterated design excellence.",
    author: "Marcus Thorne",
    role: "Director",
    company: "Thorne Gallery"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-porcelain text-rich-black">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-16">Client Words</h2>
        
        <div className="space-y-20">
          {testimonials.map((t, index) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border-b border-gray-300 pb-16 last:border-0"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-8">
                  <p className="text-3xl md:text-5xl font-serif italic leading-tight text-rich-black">
                    "{t.quote}"
                  </p>
                </div>
                <div className="md:col-span-4 flex flex-col justify-end md:items-end">
                  <p className="font-sans font-bold text-lg">{t.author}</p>
                  <p className="text-gray-500 font-serif italic">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;