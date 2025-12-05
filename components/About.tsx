import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-40 bg-rich-black text-porcelain">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Image */}
          <div className="relative">
             <motion.div
               initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
               whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
               viewport={{ once: true }}
               transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
             >
              <img 
                src="https://picsum.photos/800/1000?grayscale" 
                alt="Founder Portrait" 
                className="w-full md:w-[80%] object-cover grayscale opacity-80 hover:opacity-100 transition-opacity duration-700"
              />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 hidden md:block">
               <motion.div
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.5, duration: 0.8 }}
                 className="bg-champagne text-rich-black p-8 max-w-xs"
               >
                 <p className="font-serif italic text-lg">"Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away."</p>
               </motion.div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:pl-12">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold font-sans tracking-tight mb-8 leading-tight"
            >
              We don't just build websites. <br />
              <span className="text-gray-500 font-serif italic font-normal">We craft digital monuments.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6 text-lg md:text-xl text-gray-400 font-light leading-relaxed"
            >
              <p>
                Founded in Paris, Lumière is a design atelier dedicated to the art of digital storytelling. We reject the mundane and the template-based. Every pixel is placed with intention; every interaction is choreographed.
              </p>
              <p>
                Our philosophy is simple: Luxury is not about excess. It is about the absence of friction and the presence of meaning.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-8"
            >
              <div>
                <h4 className="text-4xl font-serif text-champagne mb-2">12+</h4>
                <p className="text-sm uppercase tracking-widest text-gray-500">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-serif text-champagne mb-2">40+</h4>
                <p className="text-sm uppercase tracking-widest text-gray-500">Awards Won</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;