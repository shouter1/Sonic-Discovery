
import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { RecommendationResponse, Song } from '../types';

interface VisualizerProps {
  data: RecommendationResponse;
}

const Visualizer: React.FC<VisualizerProps> = ({ data }) => {
  const allSongs = [
    ...data.sameArtist.map(s => ({ ...s, type: 'same' })),
    ...data.differentArtist.map(s => ({ ...s, type: 'different' })),
    ...data.crossGenre.map(s => ({ ...s, type: 'wildcard' }))
  ];

  const getColor = (type: string) => {
    switch(type) {
      case 'same': return '#60a5fa';
      case 'different': return '#c084fc';
      case 'wildcard': return '#34d399';
      default: return '#94a3b8';
    }
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const song = payload[0].payload;
      return (
        <div className="glass-panel p-3 rounded-lg border border-white/10 text-xs shadow-2xl">
          <p className="font-bold text-white">{song.title}</p>
          <p className="text-slate-400">{song.artist}</p>
          <div className="mt-2 flex flex-col gap-1">
            <span className="text-blue-400">Song Similarity: {song.songSimilarity}%</span>
            <span className="text-purple-400">Artist Similarity: {song.artistSimilarity}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[400px] w-full glass-panel rounded-2xl p-6 mt-8">
      <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6 text-center">
        Similarity Matrix (Song Similarity vs Artist Similarity)
      </h3>
      <ResponsiveContainer width="100%" height="90%">
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <XAxis 
            type="number" 
            dataKey="songSimilarity" 
            name="Song Similarity" 
            unit="%" 
            stroke="#475569" 
            fontSize={12}
            domain={[0, 100]}
            label={{ value: 'Song Similarity', position: 'insideBottom', offset: -10, fill: '#64748b', fontSize: 10 }}
          />
          <YAxis 
            type="number" 
            dataKey="artistSimilarity" 
            name="Artist Similarity" 
            unit="%" 
            stroke="#475569" 
            fontSize={12}
            domain={[0, 100]}
            label={{ value: 'Artist Similarity', angle: -90, position: 'insideLeft', offset: 10, fill: '#64748b', fontSize: 10 }}
          />
          <ZAxis type="number" range={[60, 400]} />
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
          <Scatter name="Songs" data={allSongs}>
            {allSongs.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(entry.type)} fillOpacity={0.8} stroke="#fff" strokeWidth={1} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Visualizer;
