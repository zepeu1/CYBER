import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { factions } from '../data';
import CharacterCard from './CharacterCard';

export default function Factions() {
  const [activeFaction, setActiveFaction] = useState(factions[0].id);

  const currentFaction = factions.find(f => f.id === activeFaction);

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-50" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
          <span className="text-cyber-cyan">03.</span> FACTIONS
        </h2>
        <p className="text-lg text-gray-400 font-tech tracking-wider">ZONES & SYNDICATES</p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Faction List */}
        <div className="w-full lg:w-1/4 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 hide-scrollbar">
          {factions.map((faction) => (
            <button
              key={faction.id}
              onClick={() => setActiveFaction(faction.id)}
              className={`text-left px-6 py-4 rounded-lg font-tech tracking-widest transition-all whitespace-nowrap lg:whitespace-normal ${
                activeFaction === faction.id
                  ? 'bg-cyber-cyan/20 text-cyber-cyan border-l-4 border-cyber-cyan'
                  : 'bg-cyber-gray/50 text-gray-400 hover:bg-cyber-gray hover:text-white border-l-4 border-transparent'
              }`}
            >
              <div className="font-bold text-lg">{faction.name}</div>
              <div className="text-xs opacity-70 mt-1">{faction.zone}</div>
            </button>
          ))}
        </div>

        {/* Faction Details */}
        <div className="w-full lg:w-3/4">
          <AnimatePresence mode="wait">
            {currentFaction && (
              <motion.div
                key={currentFaction.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-cyber-gray/30 border border-white/10 p-6 md:p-8 rounded-xl mb-8">
                  <h3 className="text-3xl font-display font-bold text-white mb-2">{currentFaction.name}</h3>
                  <div className="inline-block px-3 py-1 bg-white/5 text-cyber-cyan font-tech text-sm rounded mb-4">
                    ZONE: {currentFaction.zone}
                  </div>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {currentFaction.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {currentFaction.characters.map((char, idx) => (
                    <CharacterCard key={idx} character={char} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
