/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Search, 
  ArrowLeft, 
  Maximize2, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react';
import gamesData from './data/games.json';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(gamesData.map(g => g.category))];
    return cats;
  }, []);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || game.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const handlePlayGame = (game) => {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedGame(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-cyber-black/80 backdrop-blur-md border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={handleBack}
          >
            <div className="bg-neon-primary/20 p-2 rounded-xl border border-neon-primary/30">
              <Gamepad2 className="text-neon-primary w-6 h-6" />
            </div>
            <h1 className="text-2xl font-display font-bold tracking-tight text-white hidden sm:block">
              STUDYING<span className="text-neon-primary">GAMES</span>
            </h1>
          </div>

          {!selectedGame && (
            <div className="relative flex-1 max-w-md mx-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-cyber-gray border border-white/5 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-neon-primary/50 transition-colors"
              />
            </div>
          )}

          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
              <Sparkles className="w-4 h-4 text-neon-secondary" />
              Popular
            </button>
            <button className="hidden md:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
              <Zap className="w-4 h-4 text-neon-primary" />
              New
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <AnimatePresence mode="wait">
          {selectedGame ? (
            <motion.div
              key="player"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <button 
                  onClick={handleBack}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <span>Back to Library</span>
                </button>
                <div className="flex items-center gap-3">
                   <div className="bg-white/5 px-3 py-1 rounded-full text-xs font-medium text-slate-400">
                    {selectedGame.category}
                  </div>
                  <button title="Full screen" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </button>
                   <a 
                    href={selectedGame.iframeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    title="Open original site"
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="aspect-video w-full bg-cyber-gray border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative group">
                 <iframe 
                  src={selectedGame.iframeUrl}
                  className="w-full h-full border-0"
                  allowFullScreen
                  title={selectedGame.title}
                />
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 bg-cyber-gray border border-white/5 rounded-3xl">
                <div>
                  <h2 className="text-3xl font-display font-bold text-white mb-2">{selectedGame.title}</h2>
                  <p className="text-slate-400 max-w-2xl">{selectedGame.description}</p>
                </div>
                <button className="bg-neon-primary text-cyber-black font-bold px-8 py-3 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-neon-primary/20">
                  Save to Favorites
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="library"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Category Filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                      activeCategory === cat 
                      ? 'bg-neon-primary text-cyber-black' 
                      : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Game Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredGames.map((game, index) => (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="cyber-card group"
                  >
                    <div className="aspect-[4/3] bg-slate-800 relative overflow-hidden">
                      <img 
                        src={game.thumbnail} 
                        alt={game.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent opacity-60" />
                      <div className="absolute bottom-4 left-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-neon-secondary bg-cyber-black/80 px-2 py-1 rounded backdrop-blur-sm border border-neon-secondary/20">
                          {game.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 space-y-3">
                      <h3 className="text-xl font-display font-bold text-white group-hover:text-neon-primary transition-colors">
                        {game.title}
                      </h3>
                      <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">
                        {game.description}
                      </p>
                      <button 
                        onClick={() => handlePlayGame(game)}
                        className="w-full flex items-center justify-between bg-white/5 hover:bg-neon-primary group/btn px-4 py-3 rounded-xl transition-all duration-300"
                      >
                        <span className="text-sm font-bold uppercase tracking-widest group-hover/btn:text-cyber-black">Play Now</span>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover/btn:text-cyber-black group-hover/btn:translate-x-1 transition-all" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredGames.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-slate-500">No games found matching your search.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-white/5 bg-cyber-black/50 py-10 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <Gamepad2 className="text-neon-primary w-5 h-5" />
            <span className="text-sm font-display font-bold text-white uppercase tracking-tighter">
              STUDYING<span className="text-neon-primary">GAMES</span> © 2026
            </span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Safety</a>
            <a href="#" className="text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
