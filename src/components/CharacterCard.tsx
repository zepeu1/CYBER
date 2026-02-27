import React from 'react';
import { motion } from 'motion/react';
import { Character } from '../data';
import { Terminal, Crosshair, Zap, Shield } from 'lucide-react';

const CharacterCard: React.FC<{ character: Character }> = ({ character }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-cyber-gray border border-white/10 rounded-xl overflow-hidden group hover:border-cyber-cyan/50 transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-gray to-transparent z-10" />
        <img 
          src={`https://igx.kr/n/6N/${character.code}/1`} 
          alt={character.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Fallback if image fails to load
            (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${character.name}/400/400?blur=2`;
          }}
        />
        <div className="absolute bottom-4 left-4 z-20">
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            {character.name}
            <span className="text-xs font-tech px-2 py-1 bg-cyber-cyan/20 text-cyber-cyan rounded-full">
              {character.rank}
            </span>
          </h3>
          <p className="text-sm text-gray-300 font-tech tracking-widest">
            {character.age}Y / {character.gender} / {character.mbti}
          </p>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="italic text-cyber-magenta text-sm border-l-2 border-cyber-magenta pl-3 py-1">
          "{character.quote}"
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {character.personality.split(',').map((p, i) => (
            <span key={i} className="text-xs bg-white/5 text-gray-300 px-2 py-1 rounded">
              {p.trim()}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
          <div>
            <div className="flex items-center gap-1 text-xs text-cyber-cyan mb-1 font-tech">
              <Shield className="w-3 h-3" /> TYPE
            </div>
            <div className="text-sm text-white">{character.hunterType}</div>
          </div>
          <div>
            <div className="flex items-center gap-1 text-xs text-cyber-cyan mb-1 font-tech">
              <Crosshair className="w-3 h-3" /> WEAPON
            </div>
            <div className="text-sm text-white">{character.weapon}</div>
          </div>
          {character.ability !== 'X' && (
            <div className="col-span-2">
              <div className="flex items-center gap-1 text-xs text-cyber-magenta mb-1 font-tech">
                <Zap className="w-3 h-3" /> ABILITY
              </div>
              <div className="text-sm text-white">{character.ability}</div>
            </div>
          )}
          {character.bodyMod !== 'X' && (
            <div className="col-span-2">
              <div className="flex items-center gap-1 text-xs text-cyber-yellow mb-1 font-tech">
                <Terminal className="w-3 h-3" /> BODY MOD
              </div>
              <div className="text-sm text-white">{character.bodyMod}</div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default CharacterCard;
