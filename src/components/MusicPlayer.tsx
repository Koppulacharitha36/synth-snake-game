import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music2, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Cybernetic Horizon",
    artist: "AI Gen: Alpha",
    // These are real royalty-free demo tracks from SoundHelix for robust demo playback
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "from-cyan-500 to-blue-500"
  },
  {
    id: 2,
    title: "Neon Overdrive",
    artist: "AI Gen: Beta",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    color: "from-fuchsia-500 to-pink-500"
  },
  {
    id: 3,
    title: "Digital Sentience",
    artist: "AI Gen: Gamma",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
    color: "from-emerald-400 to-cyan-500"
  }
];

export const MusicPlayer = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  // Handle play/pause commands
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => {
          console.error("Playback failed", err);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  // Sync mute state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      audioRef.current.currentTime = pos * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col relative z-10 group">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onLoadedMetadata={handleTimeUpdate}
      />

      <div className="flex flex-col gap-6">
        
        {/* Track list mimicking active item */}
        <div className="flex-1 space-y-2 overflow-hidden">
          <div className="track-active p-3 rounded-lg flex items-center space-x-3 w-full">
            <div className="w-10 h-10 bg-cyan-900/50 rounded flex items-center justify-center text-cyan-400 font-mono text-[10px]">
              {isPlaying ? (
                <div className="flex items-end space-x-0.5 h-4 mx-auto w-full justify-center px-2">
                  <div className="w-1 bg-cyan-400 animate-pulse h-full"></div>
                  <div className="w-1 bg-cyan-400 animate-pulse h-[60%]"></div>
                  <div className="w-1 bg-cyan-400 animate-pulse h-[80%]"></div>
                </div>
              ) : (
                String(currentTrackIndex + 1).padStart(2, '0')
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold truncate text-white">{currentTrack.title}</div>
              <div className="text-[10px] opacity-60 uppercase truncate text-cyan-400">{currentTrack.artist}</div>
            </div>
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 text-white/40 hover:text-white transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Audio Visualizer matching the theme */}
        <div className="p-4 bg-black/40 rounded-xl border border-white/5 relative overflow-hidden">
          {isPlaying && (
             <div className={`absolute inset-0 bg-gradient-to-r ${currentTrack.color} opacity-10`} />
          )}
          <div className="flex justify-between text-[10px] uppercase mb-2 text-cyan-400 relative z-10">
            <span>Visualization</span>
            <span>{isPlaying ? 'ACTIVE' : 'IDLE'}</span>
          </div>
          <div className="flex items-end space-x-1 h-12 relative z-10 opacity-80">
            {[20, 50, 90, 70, 30, 60, 100].map((height, i) => (
              <div 
                key={i} 
                className={`flex-1 bg-cyan-400 ${isPlaying ? 'animate-pulse' : 'opacity-30'}`}
                style={{ 
                  height: isPlaying ? `${Math.max(10, Math.random() * height)}%` : '10%',
                  opacity: isPlaying ? [0.4, 0.6, 0.8, 1, 0.5, 1, 1][i] : 0.2,
                  animationDelay: `${i * 0.1}s`,
                  transition: 'height 0.2s ease'
                }}
              ></div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="flex items-center space-x-6">
            <div onClick={prevTrack} className="btn-control text-white/50">
              <SkipBack className="w-4 h-4 fill-current" />
            </div>
            <div 
              onClick={togglePlay}
              className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center text-cyan-400 bg-cyan-400/10 shadow-[0_0_15px_rgba(0,243,255,0.3)] cursor-pointer hover:bg-cyan-400/20 transition-all active:scale-95"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
            </div>
            <div onClick={nextTrack} className="btn-control text-white/50">
              <SkipForward className="w-4 h-4 fill-current" />
            </div>
          </div>

          <div className="w-full flex items-center space-x-3">
            <span className="text-[9px] font-mono opacity-50 w-8 text-right">{formatTime(progress)}</span>
            <div 
              className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer"
              onClick={handleProgressClick}
            >
              <div 
                className="h-full bg-cyan-400 shadow-[0_0_8px_#00f3ff]" 
                style={{ width: `${duration ? (progress / duration) * 100 : 0}%` }}
              ></div>
            </div>
            <span className="text-[9px] font-mono opacity-50 w-8">{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
