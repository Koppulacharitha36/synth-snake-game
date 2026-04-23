import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div 
      className="min-h-screen flex flex-col p-4 md:p-6 space-y-6 box-border font-sans"
      style={{ 
        backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(0,243,255,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,0,255,0.05) 0%, transparent 50%)',
        backgroundColor: '#020205'
      }}
    >
      {/* Header */}
      <header className="flex justify-between items-center px-4 w-full max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-fuchsia-600 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-white rounded-sm transform rotate-45 flex items-center justify-center">
              <div className="w-1 h-1 bg-white"></div>
            </div>
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tighter uppercase neon-cyan italic">
            Synth Snake
          </h1>
        </div>
        
        <div className="glass px-6 py-2 hidden md:flex items-center">
           <span className="text-[10px] uppercase tracking-widest text-cyan-400 opacity-80 font-bold">Vibe & Play</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:space-x-6 overflow-hidden max-w-[1400px] w-full mx-auto relative z-10">
        
        {/* Left Column: Snake Game */}
        <section className="flex-1 relative flex items-center justify-center glass p-4 md:p-8 overflow-hidden rounded-2xl">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="w-full flex-1 flex flex-col items-center justify-center relative z-10 h-full">
            <SnakeGame />
          </div>
        </section>

        {/* Right Column: Music Player */}
        <aside className="w-full lg:w-80 flex flex-col lg:h-full space-y-6">
          <div className="glass p-6 w-full h-full flex flex-col space-y-4 relative overflow-hidden">
            <h2 className="text-xs uppercase tracking-widest font-bold text-cyan-400 opacity-80 px-2 pb-2">Audio Stream</h2>
            <MusicPlayer />
            
            <div className="mt-auto pt-6">
              <div className="text-center p-4 rounded-xl border border-white/5 bg-black/40 w-full">
                <div className="flex justify-between text-[10px] uppercase mb-2 text-cyan-400">
                  <span>Controls</span>
                </div>
                <ul className="text-sm text-gray-400 font-mono space-y-1 text-left inline-block w-full">
                  <li className="flex justify-between items-center"><span className="text-white bg-white/10 px-1 rounded text-xs">WASD / ARROWS</span> <span className="text-xs">Navigate</span></li>
                  <li className="flex justify-between items-center mt-2"><span className="text-white bg-white/10 px-1 rounded text-xs">SPACE</span> <span className="text-xs">Pause Game</span></li>
                </ul>
              </div>
            </div>
          </div>
        </aside>
        
      </main>
      
      <footer className="text-center text-gray-600 font-mono text-xs py-2 mt-auto">
        AI generated dummy music via SoundHelix.
      </footer>
    </div>
  );
}
