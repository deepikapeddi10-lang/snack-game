import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Drive [Synthwave]',
    artist: 'AI Generator Alpha',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 2,
    title: 'Cyber City Nights',
    artist: 'AI Generator Beta',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 3,
    title: 'Midnight Run',
    artist: 'AI Generator Gamma',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];

export function MusicPlayer() {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [progress, setProgress] = useState(0);

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const currentTrack = TRACKS[currentIdx];

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(e => console.error("Playback failed", e));
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying, currentIdx]);

    const togglePlay = () => setIsPlaying(prev => !prev);

    const handleNext = () => {
        setCurrentIdx((prev) => (prev + 1) % TRACKS.length);
        setProgress(0);
    };

    const handlePrev = () => {
        setCurrentIdx((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
        setProgress(0);
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const current = audioRef.current.currentTime;
            const duration = audioRef.current.duration;
            if (duration) {
                setProgress((current / duration) * 100);
            }
        }
    };

    const handleEnded = () => {
        handleNext();
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    return (
        <aside className="w-80 h-full border-r border-zinc-800 bg-zinc-900/50 flex flex-col p-6 shrink-0 z-20 overflow-y-auto">
            <audio
                ref={audioRef}
                src={currentTrack.url}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
            />

            <div className="flex items-center gap-3 mb-10 shrink-0">
                <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                    <Music className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-bold tracking-tight uppercase">SonicSnake</h1>
            </div>

            <div className="flex-1">
                <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">Playlist</h2>
                <div className="space-y-2">
                    {TRACKS.map((track, idx) => {
                        const isActive = currentIdx === idx;
                        return (
                            <div 
                                key={track.id} 
                                onClick={() => { setCurrentIdx(idx); setProgress(0); setIsPlaying(true); }}
                                className={`p-3 rounded-xl flex items-center gap-4 cursor-pointer transition-colors ${
                                    isActive ? 'bg-cyan-500/10 border border-cyan-500/30' : 'hover:bg-zinc-800/50'
                                }`}
                            >
                                <div className={`w-10 h-10 rounded flex items-center justify-center font-mono text-xs shrink-0 ${
                                    isActive ? 'bg-zinc-800 text-cyan-400' : 'bg-zinc-800 text-zinc-500'
                                }`}>
                                    0{idx + 1}
                                </div>
                                <div className="flex-1 overflow-hidden">
                                    <p className={`text-sm font-medium truncate ${isActive ? 'text-zinc-100' : 'text-zinc-300'}`}>{track.title}</p>
                                    <p className={`text-xs ${isActive ? 'text-cyan-400' : 'text-zinc-500'}`}>{track.artist}</p>
                                </div>
                                {isActive && isPlaying && (
                                    <div className="w-2 h-2 shrink-0 bg-cyan-400 rounded-full animate-pulse" />
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>

            <div className="bg-zinc-800/80 p-4 rounded-2xl shrink-0 mt-6 md:mt-10 lg:mt-6">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg shadow-lg flex items-center justify-center relative overflow-hidden shrink-0">
                        {isPlaying && <div className="absolute inset-0 bg-white/20 animate-pulse" />}
                        <Music size={20} className="text-white relative z-10" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-bold truncate text-zinc-100">{currentTrack.title}</p>
                        <p className="text-xs text-zinc-400 truncate">Active Session</p>
                    </div>
                </div>
                <div className="flex items-center justify-between mb-3 px-2">
                    <button onClick={handlePrev} className="text-zinc-400 hover:text-white transition-colors">
                        <SkipBack size={20} fill="currentColor" />
                    </button>
                    <button onClick={togglePlay} className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform">
                        {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
                    </button>
                    <button onClick={handleNext} className="text-zinc-400 hover:text-white transition-colors">
                        <SkipForward size={20} fill="currentColor" />
                    </button>
                </div>
                <div className="h-1 bg-zinc-700 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 shadow-[0_0_8px_#06b6d4] transition-all duration-200" style={{ width: `${progress}%` }} />
                </div>
            </div>
        </aside>
    );
}
