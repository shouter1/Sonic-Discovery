
import React, { useState, useCallback } from 'react';
import { Search, Loader2, Music2, AlertCircle, Headphones, Sparkles, Radio } from 'lucide-react';
import { getMusicRecommendations } from './services/geminiService';
import { RecommendationResponse, LoadingState } from './types';
import RecommendationCard from './components/RecommendationCard';
import Visualizer from './components/Visualizer';

const App: React.FC = () => {
  const [songInput, setSongInput] = useState('');
  const [artistInput, setArtistInput] = useState('');
  const [results, setResults] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!songInput || !artistInput) return;

    setLoading(LoadingState.LOADING);
    setError(null);
    try {
      const data = await getMusicRecommendations(songInput, artistInput);
      setResults(data);
      setLoading(LoadingState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError('Could not find recommendations. Please try another song or check your connection.');
      setLoading(LoadingState.ERROR);
    }
  }, [songInput, artistInput]);

  return (
    <div className="min-h-screen pb-20 selection:bg-blue-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[0%] right-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]"></div>
      </div>

      <header className="pt-12 pb-8 text-center px-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20 text-blue-400">
            <Radio size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
            Sonic Discovery
          </h1>
        </div>
        <p className="text-slate-400 text-lg max-w-xl mx-auto font-light leading-relaxed">
          Unlock hidden musical treasures using AI. Find deep cuts, sound-alikes, and unexpected genre cross-overs.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4">
        {/* Search Section */}
        <section className="mb-16">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto glass-panel p-6 md:p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Song Name</label>
                <div className="relative">
                  <Music2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Enter song name..."
                    className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all text-white placeholder:text-slate-600"
                    value={songInput}
                    onChange={(e) => setSongInput(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Artist</label>
                <div className="relative">
                  <Headphones className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Enter artist..."
                    className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all text-white placeholder:text-slate-600"
                    value={artistInput}
                    onChange={(e) => setArtistInput(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading === LoadingState.LOADING}
              className="group w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-blue-900/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading === LoadingState.LOADING ? (
                <>
                  <Loader2 className="animate-spin" />
                  Analyzing Sound Profile...
                </>
              ) : (
                <>
                  <Search size={22} />
                  Discover Recommendations
                </>
              )}
            </button>
          </form>
        </section>

        {/* Status Messages */}
        {error && (
          <div className="max-w-md mx-auto mb-12 flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Results Sections */}
        {results && loading === LoadingState.SUCCESS && (
          <div className="space-y-16">
            {/* Summary Visualizer */}
            <Visualizer data={results} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Category 1 */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Deep Dive</h2>
                    <p className="text-xs text-slate-500 font-medium">Similar tracks by {results.inputSong.artist}</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {results.sameArtist.map((song, idx) => (
                    <RecommendationCard key={idx} song={song} category="same" />
                  ))}
                </div>
              </div>

              {/* Category 2 */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20">
                    <Radio size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Echo Tracks</h2>
                    <p className="text-xs text-slate-500 font-medium">Capture the same atmosphere</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {results.differentArtist.map((song, idx) => (
                    <RecommendationCard key={idx} song={song} category="different" />
                  ))}
                </div>
              </div>

              {/* Category 3 */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Musical Wildcards</h2>
                    <p className="text-xs text-slate-500 font-medium">Cross-genre recommendations</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {results.crossGenre.map((song, idx) => (
                    <RecommendationCard key={idx} song={song} category="wildcard" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {loading === LoadingState.IDLE && (
          <div className="text-center py-20 animate-pulse">
            <Music2 size={64} className="mx-auto text-slate-800 mb-6" />
            <h2 className="text-xl font-medium text-slate-700">Type in a song to begin your discovery journey</h2>
          </div>
        )}
      </main>

      <footer className="mt-20 py-12 border-t border-slate-800 text-center">
        <p className="text-slate-600 text-sm flex items-center justify-center gap-2">
          Powered by Gemini AI • Built for Music Explorers
        </p>
      </footer>
    </div>
  );
};

export default App;
