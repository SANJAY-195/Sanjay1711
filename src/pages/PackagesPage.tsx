import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Plane, Hotel, Briefcase, MapPin, 
  Clock, Star, CheckCircle2, ArrowRight,
  Utensils, Info, X, Search
} from 'lucide-react';
import { PACKAGES } from '../data/mockData';
import { TravelPackage } from '../types';

export const PackagesPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(true);
  const [selectedPackage, setSelectedPackage] = React.useState<TravelPackage | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [displayPackages, setDisplayPackages] = React.useState<TravelPackage[]>([]);

  const fetchPackages = async (query?: string) => {
    setLoading(true);
    try {
      const url = query ? `/api/packages?query=${query}` : '/api/packages';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch packages');
      const data = await response.json();
      setDisplayPackages(data);
    } catch (error) {
      console.error('Error fetching packages:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchPackages();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPackages(searchQuery);
  };

  const handleBookNow = (pkg: TravelPackage) => {
    navigate('/checkout', { state: { bookingType: 'package', item: pkg } });
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative h-[400px] rounded-[40px] overflow-hidden mb-16 shadow-2xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover"
            alt="Luxury Holiday"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/40 to-transparent flex items-center px-12">
            <div className="max-w-xl">
              <span className="bg-navy text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
                Exclusive Summer Deals
              </span>
              <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
                Curated Luxury <br /> <span className="text-white italic">Holiday Packages</span>
              </h1>
              <p className="text-white/80 text-lg mb-8 font-light">
                All-inclusive experiences designed for the discerning traveller. Flights, hotels, and memories included.
              </p>
              
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 max-w-md">
                <Search className="text-white/60 w-5 h-5 ml-3" />
                <input 
                  type="text" 
                  placeholder="Search destination (e.g. Paris, Tokyo)..." 
                  className="bg-transparent text-white placeholder:text-white/40 text-sm flex-1 focus:outline-none py-2"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="navy-gradient px-6 py-2 rounded-xl text-white text-xs font-bold hover:scale-105 transition-transform">
                  Search
                </button>
              </form>
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <button 
            onClick={() => fetchPackages()}
            className="bg-navy text-white px-6 py-2 rounded-xl text-sm font-bold shadow-md"
          >
            All Packages
          </button>
          <button className="bg-white text-navy/60 hover:text-navy px-6 py-2 rounded-xl text-sm font-bold border border-slate-200 transition-all">Beach Holidays</button>
          <button className="bg-white text-navy/60 hover:text-navy px-6 py-2 rounded-xl text-sm font-bold border border-slate-200 transition-all">Mountain Retreats</button>
          <button className="bg-white text-navy/60 hover:text-navy px-6 py-2 rounded-xl text-sm font-bold border border-slate-200 transition-all">Heritage Tours</button>
          <button className="bg-white text-navy/60 hover:text-navy px-6 py-2 rounded-xl text-sm font-bold border border-slate-200 transition-all">International</button>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-[40px] h-[500px] animate-pulse shadow-sm" />
            ))
          ) : (
            displayPackages.map((pkg) => (
              <motion.div 
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-slate-100 group hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-72">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-navy shadow-lg">
                    {pkg.duration}
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div className="flex gap-2">
                      {pkg.inclusions.map(inc => (
                        <div key={inc} className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white border border-white/20">
                          {inc === 'Flight' && <Plane className="w-4 h-4" />}
                          {inc === 'Hotel' && <Hotel className="w-4 h-4" />}
                          {inc === 'Meals' && <Utensils className="w-4 h-4" />}
                          {inc === 'Transfer' && <MapPin className="w-4 h-4" />}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-navy">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-bold text-navy">{pkg.rating}</span>
                    </div>
                    <span className="text-[10px] font-bold text-navy/40 uppercase tracking-widest">{pkg.destination}</span>
                  </div>
                  
                  <h3 className="text-2xl font-serif font-bold text-navy mb-4 group-hover:text-navy/60 transition-colors">{pkg.name}</h3>
                  
                  <ul className="space-y-3 mb-8">
                    {pkg.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-navy/60">
                        <CheckCircle2 className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                    <div>
                      <span className="text-[10px] text-navy/40 font-bold uppercase block mb-1">Per Person</span>
                      <span className="text-3xl font-bold text-navy">₹{pkg.price.toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedPackage(pkg)}
                      className="navy-gradient w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:w-32 transition-all overflow-hidden relative"
                    >
                      <ArrowRight className="w-6 h-6 absolute left-3" />
                      <span className="ml-6 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">Details</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Package Detail Modal */}
        {selectedPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
              onClick={() => setSelectedPackage(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative bg-white w-full max-w-5xl max-h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedPackage(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img 
                  src={selectedPackage.image} 
                  alt={selectedPackage.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                <div className="flex items-center gap-2 text-navy mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">{selectedPackage.destination}</span>
                </div>
                <h2 className="text-3xl font-serif font-bold text-navy mb-2">{selectedPackage.name}</h2>
                <p className="text-navy/40 text-sm font-bold mb-6">{selectedPackage.duration}</p>
                
                <div className="space-y-8 mb-8">
                  <div>
                    <h4 className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-4">Itinerary Highlights</h4>
                    <div className="space-y-4">
                      {selectedPackage.itinerary.map((item) => (
                        <div key={item.day} className="flex gap-4">
                          <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                            <span className="text-xs font-bold text-navy">D{item.day}</span>
                          </div>
                          <div>
                            <h5 className="text-sm font-bold text-navy mb-1">{item.title}</h5>
                            <p className="text-xs text-navy/60 leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-4">What's Included</h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedPackage.inclusions.map(inc => (
                        <div key={inc} className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-bold text-navy/70">
                          {inc === 'Flight' && <Plane className="w-3 h-3 text-navy" />}
                          {inc === 'Hotel' && <Hotel className="w-3 h-3 text-navy" />}
                          {inc === 'Meals' && <Utensils className="w-3 h-3 text-navy" />}
                          {inc === 'Transfer' && <MapPin className="w-3 h-3 text-navy" />}
                          {inc}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-bold text-navy">₹{selectedPackage.price.toLocaleString()}</span>
                    <span className="text-navy/40 text-sm ml-1">/ person</span>
                  </div>
                  <button 
                    onClick={() => handleBookNow(selectedPackage)}
                    className="navy-gradient text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-navy/20 hover:scale-105 transition-transform"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Why Packages? */}
        <div className="mt-32 bg-navy rounded-[60px] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight">
                Why Book a <br /> <span className="text-white/60">GreyAtlas Package?</span>
              </h2>
              <div className="space-y-8">
                {[
                  { title: 'Best Price Guarantee', desc: 'We bundle services to save you up to 30% compared to individual bookings.' },
                  { title: 'Seamless Transfers', desc: 'Private luxury vehicles waiting for you at every step of your journey.' },
                  { title: 'Curated Itineraries', desc: 'Expert-designed tours that balance sightseeing with relaxation.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <span className="text-white font-bold">0{i+1}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">{item.title}</h4>
                      <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=800&q=80" 
                className="rounded-[40px] shadow-2xl relative z-10"
                alt="Travel Experience"
              />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 navy-gradient rounded-3xl -z-0 rotate-12" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
