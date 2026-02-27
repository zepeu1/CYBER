import { motion } from 'motion/react';
import { Globe, Cpu, ShieldAlert } from 'lucide-react';

export default function Worldview() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-50" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
          <span className="text-cyber-magenta">01.</span> WORLDVIEW
        </h2>
        <p className="text-lg text-gray-400 font-tech tracking-wider">YEAR 2170 / URBAN FANTASY / DARK FANTASY</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-cyber-gray/50 border border-white/10 p-8 rounded-xl backdrop-blur-sm hover:border-cyber-cyan/50 transition-colors"
        >
          <Globe className="w-12 h-12 text-cyber-cyan mb-6" />
          <h3 className="text-2xl font-bold mb-4 text-white">분열된 세계</h3>
          <p className="text-gray-400 leading-relaxed">
            고도로 기술이 발전한 미래 세계, 지금까지 세상의 중심이었던 이능을 사용하는 헌터들과 새롭게 등장한 헌터들의 갈등이 빈번함. 권력을 잡기 위해 각 구역을 나누어 크고 작은 전투가 일어나는 중.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-cyber-gray/50 border border-white/10 p-8 rounded-xl backdrop-blur-sm hover:border-cyber-magenta/50 transition-colors"
        >
          <Cpu className="w-12 h-12 text-cyber-magenta mb-6" />
          <h3 className="text-2xl font-bold mb-4 text-white">사이버 헌터</h3>
          <p className="text-gray-400 leading-relaxed">
            약 10년 전 등장한 신체 개조 등의 최신 기술을 이용해 싸우는 새로운 헌터. 기술의 발전과 함께 급부상하며 기존 질서를 위협하고 있다.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-cyber-gray/50 border border-white/10 p-8 rounded-xl backdrop-blur-sm hover:border-cyber-yellow/50 transition-colors"
        >
          <ShieldAlert className="w-12 h-12 text-cyber-yellow mb-6" />
          <h3 className="text-2xl font-bold mb-4 text-white">오리진 헌터</h3>
          <p className="text-gray-400 leading-relaxed">
            1000년 이상을 존재해온 이능을 사용하는 헌터. A~Z구역과 탑과의 분리로 헌터라는 칭호는 유지하며 일종의 해결사 역할을 하는 중.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
