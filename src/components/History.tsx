import { motion } from 'motion/react';
import { history } from '../data';

export default function History() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative bg-cyber-dark">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-magenta to-transparent opacity-50" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
          <span className="text-cyber-yellow">02.</span> HISTORY
        </h2>
        <p className="text-lg text-gray-400 font-tech tracking-wider">TIMELINE OF EVENTS</p>
      </motion.div>

      <div className="relative border-l border-white/20 ml-4 md:ml-8">
        {history.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="mb-10 ml-8 relative"
          >
            <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-cyber-black border-2 border-cyber-cyan" />
            <h3 className="text-xl font-tech font-bold text-cyber-cyan mb-2">{item.time}</h3>
            <p className="text-gray-300 leading-relaxed bg-cyber-gray/30 p-4 rounded-r-lg border-l-2 border-cyber-cyan/50">
              {item.event}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
