import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, MapPin, Compass, 
  Sun, Mountain, Landmark, 
  Tent, Sparkles, ArrowRight,
  TrendingUp, Calendar, X
} from 'lucide-react';
import { DESTINATIONS } from '../data/mockData';
import { Link } from 'react-router-dom';
import { Destination } from '../types';

export const ExplorePage = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const [selectedDestination, setSelectedDestination] = React.useState<Destination | null>(null);

  const categories = [
    { name: 'Beach', icon: Sun, color: 'bg-blue-500' },
    { name: 'Mountains', icon: Mountain, color: 'bg-emerald-500' },
    { name: 'Heritage', icon: Landmark, color: 'bg-amber-600' },
    { name: 'Adventure', icon: Tent, color: 'bg-orange-500' },
    { name: 'Spiritual', icon: Sparkles, color: 'bg-purple-500' },
  ];
  const [destinations, setDestinations] = React.useState<Destination[]>([]);
  const [loading, setLoading] = React.useState(true);

  const fetchDestinations = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/destinations');
      if (!response.ok) throw new Error('Failed to fetch destinations');
      const data = await response.json();
      setDestinations(data);
    } catch (error) {
      console.error('Error fetching destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchDestinations();
  }, []);

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dest.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? dest.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold text-navy mb-6"
          >
            Where to <span className="text-gold italic">Next?</span>
          </motion.h1>
          <p className="text-navy/60 text-lg max-w-2xl mx-auto mb-10">
            Discover hidden gems and legendary landmarks across the globe. Your next adventure starts with a single search.
          </p>

          <div className="max-w-3xl mx-auto relative">
            <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-xl border border-slate-100">
              <div className="flex-1 flex items-center gap-3 px-4">
                <Search className="text-gold w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Search destinations, attractions, or experiences..." 
                  className="w-full bg-transparent py-3 text-sm font-medium focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="gold-gradient px-8 py-3 rounded-xl text-white font-bold shadow-lg">
                Explore
              </button>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-6 mb-20">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setSelectedCategory(null)}
            className={`group flex flex-col items-center gap-3 transition-all ${!selectedCategory ? 'scale-110' : 'opacity-60 hover:opacity-100'}`}
          >
            <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Compass className="w-8 h-8" />
            </div>
            <span className="text-xs font-bold text-navy uppercase tracking-widest">All</span>
          </motion.button>
          {categories.map((cat, i) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedCategory(cat.name)}
              className={`group flex flex-col items-center gap-3 transition-all ${selectedCategory === cat.name ? 'scale-110' : 'opacity-60 hover:opacity-100'}`}
            >
              <div className={`w-16 h-16 ${cat.color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold text-navy uppercase tracking-widest">{cat.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Featured Destinations Grid */}
        <div className="mb-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-2">
                {selectedCategory ? `${selectedCategory} Destinations` : 'Popular Destinations'}
              </h2>
              <p className="text-navy/60">The most sought-after experiences right now.</p>
            </div>
            <div className="flex items-center gap-2 text-gold font-bold text-sm">
              <TrendingUp className="w-4 h-4" /> Trending Now
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <motion.div 
                key={dest.id}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedDestination(dest)}
                className="group relative h-[450px] rounded-[40px] overflow-hidden shadow-xl cursor-pointer"
              >
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
                
                <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
                  <Calendar className="text-gold w-4 h-4" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">{dest.bestTime}</span>
                </div>

                <div className="absolute bottom-8 left-8 right-8">
                  <span className="text-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block">{dest.category}</span>
                  <h3 className="text-3xl font-serif font-bold text-white mb-4">{dest.name}, {dest.country}</h3>
                  <p className="text-white/70 text-sm mb-6 line-clamp-2 font-light leading-relaxed">
                    {dest.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {dest.attractions.map(attr => (
                      <span key={attr} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg text-[10px] font-bold text-white border border-white/10">
                        {attr}
                      </span>
                    ))}
                  </div>

                  <Link to="/packages" className="flex items-center gap-2 text-white font-bold text-sm group-hover:gap-4 transition-all">
                    Explore Packages <ArrowRight className="text-gold w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Destination Detail Modal */}
        {selectedDestination && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
              onClick={() => setSelectedDestination(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col"
            >
              <button 
                onClick={() => setSelectedDestination(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-64 md:h-80 overflow-hidden">
                <img 
                  src={selectedDestination.image} 
                  alt={selectedDestination.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 md:p-12 overflow-y-auto">
                <div className="flex items-center gap-2 text-gold mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">{selectedDestination.country}</span>
                </div>
                <h2 className="text-4xl font-serif font-bold text-navy mb-6">{selectedDestination.name}</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                  <div className="md:col-span-2">
                    <h4 className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-4">About the Destination</h4>
                    <p className="text-navy/70 leading-relaxed mb-8">
                      {selectedDestination.description}
                    </p>
                    
                    <h4 className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-4">Key Attractions</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedDestination.attractions.map(attr => (
                        <div key={attr} className="flex items-center gap-3 text-sm text-navy/70">
                          <div className="w-2 h-2 rounded-full bg-gold" />
                          {attr}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-8">
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <h5 className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-4">Best Time to Visit</h5>
                      <div className="flex items-center gap-3 text-navy font-bold">
                        <Calendar className="text-gold w-5 h-5" />
                        {selectedDestination.bestTime}
                      </div>
                    </div>
                    
                    <Link 
                      to="/packages" 
                      className="block w-full gold-gradient text-center py-4 rounded-2xl text-white font-bold shadow-lg shadow-gold/20 hover:scale-105 transition-transform"
                    >
                      View Packages
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Travel Inspiration */}
        <div className="bg-white rounded-[60px] p-12 md:p-20 shadow-sm border border-slate-100">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-navy mb-4">Travel Inspiration</h2>
            <p className="text-navy/60">Stories and guides to help you plan your next luxury escape.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: 'Top 10 Private Islands for 2026', 
                image: 'https://images.unsplash.com/photo-1540202404-a2f29036bb52?auto=format&fit=crop&w=800&q=80',
                date: 'Mar 15, 2026',
                author: 'Elena Rossi'
              },
              { 
                title: 'The Art of Slow Travel in Tuscany', 
                image: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=800&q=80',
                date: 'Mar 12, 2026',
                author: 'Julian Vane'
              },
              { 
                title: 'Modern Luxury: Dubai Reimagined', 
                image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80',
                date: 'Mar 10, 2026',
                author: 'Sarah Chen'
              },
            ].map((blog, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
              >
                <div className="h-64 rounded-3xl overflow-hidden mb-6">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex items-center gap-4 text-[10px] font-bold text-navy/40 uppercase tracking-widest mb-3">
                  <span>{blog.date}</span>
                  <span className="w-1 h-1 bg-gold rounded-full" />
                  <span>By {blog.author}</span>
                </div>
                <h4 className="text-xl font-serif font-bold text-navy group-hover:text-gold transition-colors">{blog.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
