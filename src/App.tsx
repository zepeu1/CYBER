import Hero from './components/Hero';
import Worldview from './components/Worldview';
import History from './components/History';
import Factions from './components/Factions';

export default function App() {
  return (
    <div className="min-h-screen bg-cyber-black text-white font-sans selection:bg-cyber-magenta selection:text-white">
      <div className="scanlines" />
      
      <main className="relative z-10">
        <Hero />
        <Worldview />
        <History />
        <Factions />
      </main>
      
      <footer className="py-8 text-center border-t border-white/10 mt-24">
        <p className="text-cyber-cyan font-tech tracking-widest text-sm">
          © 2170 CYBER. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
}
