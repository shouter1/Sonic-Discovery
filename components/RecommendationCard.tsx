
import React from 'react';
import { Song } from '../types';
import { ExternalLink, Info, Layers, Music } from 'lucide-react';

interface RecommendationCardProps {
  song: Song;
  category: 'same' | 'different' | 'wildcard';
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ song, category }) => {
  const categoryConfig = {
    same: { color: 'text-blue-400', bg: 'bg-blue-400/10', label: 'Artist Deep Dive' },
    different: { color: 'text-purple-400', bg: 'bg-purple-400/10', label: 'Similar Vibes' },
    wildcard: { color: 'text-emerald-400', bg: 'bg-emerald-400/10', label: 'Genre Wildcard' },
  };

  const { color, bg, label } = categoryConfig[category];

  return (
    <div className="group relative flex flex-col p-5 glass-panel rounded-2xl hover:scale-[1.02] transition-all duration-300 shadow-xl overflow-hidden">
      {/* Background Glow */}
      <div className={`absolute -right-12 -top-12 w-32 h-32 rounded-full blur-3xl opacity-20 ${bg}`}></div>
      
      <div className="flex justify-between items-start mb-4">
        <span className={`px-2 py-1 rounded-md text-[10px] uppercase font-bold tracking-widest ${bg} ${color}`}>
          {label}
        </span>
        <Music className={`w-4 h-4 ${color}`} />
      </div>

      <h3 className="text-xl font-bold text-white mb-1 line-clamp-1 group-hover:text-blue-300 transition-colors">
        {song.title}
      </h3>
      <p className="text-slate-400 font-medium mb-3">{song.artist}</p>
      
      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Layers className="w-3 h-3" />
          <span className="truncate">{song.album || 'Unknown Album'} • {song.year || 'N/A'}</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <div className="px-2 py-0.5 rounded border border-slate-700">{song.genre}</div>
        </div>
      </div>

      <div className="p-3 bg-slate-900/50 rounded-lg mb-6 flex-grow">
        <p className="text-xs text-slate-300 italic leading-relaxed">
          <span className="font-bold not-italic mr-1 text-slate-100">Why?</span>
          {song.reason}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="flex justify-between text-[10px] text-slate-500 mb-1">
            <span>Song Sim.</span>
            <span>{song.songSimilarity}%</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={`h-full ${color.replace('text-', 'bg-')}`} 
              style={{ width: `${song.songSimilarity}%` }}
            ></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[10px] text-slate-500 mb-1">
            <span>Artist Sim.</span>
            <span>{song.artistSimilarity}%</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={`h-full ${color.replace('text-', 'bg-')}`} 
              style={{ width: `${song.artistSimilarity}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      <a 
        href={song.spotifyUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-6 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#1DB954] hover:bg-[#1ed760] text-white font-bold text-sm transition-all shadow-lg shadow-green-900/20 active:scale-[0.98]"
      >
        <ExternalLink size={16} />
        Listen on Spotify
      </a>
    </div>
  );
};

export default RecommendationCard;
