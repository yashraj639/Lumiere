import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center bg-porcelain pt-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 py-22 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left Content */}
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[14vw] md:text-[9vw] leading-[0.9] font-sans font-bold tracking-tighter text-rich-black -ml-1 md:-ml-2"
            >
              DIGITAL <br /> LEGACY
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-12 max-w-lg"
            >
              <p className="text-xl md:text-2xl font-serif italic text-gray-600 leading-relaxed">
                We craft digital monuments for brands that define culture. Not
                for everyone, but definitely for you.
              </p>
            </motion.div>
          </div>

          {/* Right Content / Visual Element */}
          <div className="lg:col-span-4 flex flex-col items-end justify-between h-full">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 1, ease: "circOut" }}
              className="w-full h-[1px] bg-rich-black mb-8 origin-left"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="hidden lg:block w-full"
            >
              <img
                src="https://picsum.photos/400/600?grayscale"
                alt="Studio Reel Preview"
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700 ease-out shadow-2xl"
              />
              <p className="text-xs font-sans uppercase tracking-widest mt-4 text-right">
                Latest Showreel [02:14]
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      
    </section>
  );
};

export default Hero;
