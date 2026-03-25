import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Star, MapPin, Wifi, Coffee, 
  Wind, Car, Dumbbell, Utensils,
  ChevronLeft, ChevronRight, Grid, List,
  X, Info, CheckCircle2, Search,
  Calendar, Users, Filter
} from 'lucide-react';
import { HOTELS } from '../data/mockData';
import { Hotel, cn } from '../types';

export const HotelsPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(true);
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [selectedHotel, setSelectedHotel] = React.useState<Hotel | null>(null);
  const [hotels, setHotels] = React.useState<Hotel[]>([]);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [starFilter, setStarFilter] = React.useState<number[]>([]);
  const [priceRange, setPriceRange] = React.useState<number>(100000);
  const [sortBy, setSortBy] = React.useState<'price' | 'rating' | 'default'>('price');

  const fetchHotels = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('city', searchQuery);
      if (starFilter.length > 0) params.append('rating', starFilter.join(','));
      params.append('maxPrice', priceRange.toString());

      const response = await fetch(`/api/hotels?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch hotels');
      const data = await response.json();
      setHotels(data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchHotels();
  }, [starFilter, priceRange]);

  const handleSearch = () => {
    fetchHotels();
  };

  const amenityIcons: Record<string, any> = {
    WiFi: Wifi,
    Pool: Wind,
    Spa: Coffee,
    Gym: Dumbbell,
    Restaurant: Utensils,
    Parking: Car,
    'Lake View': MapPin,
    'Private Butler': Star,
    'Beach Access': MapPin
  };

  const sortedHotels = [...hotels].sort((a, b) => {
    if (sortBy === 'price') return a.pricePerNight - b.pricePerNight;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });
  const handleBookNow = (hotel: Hotel) => {
    navigate('/checkout', { state: { bookingType: 'hotel', item: hotel } });
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Search & Filter Section */}
        <div className="bg-white rounded-[32px] p-8 shadow-xl border border-slate-100 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            {/* Destination */}
            <div className="md:col-span-1">
              <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-2 ml-1">Destination</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy/40" />
                <input 
                  type="text"
                  placeholder="Where are you going?"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-gold/20 transition-all text-sm font-bold text-navy"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Dates */}
            <div className="md:col-span-1">
              <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-2 ml-1">Check-in / Check-out</label>
              <div className="flex items-center gap-2 px-4 py-4 bg-slate-50 rounded-2xl text-sm font-bold text-navy cursor-pointer hover:bg-slate-100 transition-colors">
                <Calendar className="w-4 h-4 text-navy/40" />
                <span>24 Mar - 28 Mar</span>
              </div>
            </div>

            {/* Guests */}
            <div className="md:col-span-1">
              <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-2 ml-1">Guests</label>
              <div className="flex items-center gap-2 px-4 py-4 bg-slate-50 rounded-2xl text-sm font-bold text-navy cursor-pointer hover:bg-slate-100 transition-colors">
                <Users className="w-4 h-4 text-navy/40" />
                <span>2 Adults, 1 Room</span>
              </div>
            </div>

            {/* Search Button */}
            <button className="gold-gradient w-full py-4 rounded-2xl text-white font-bold shadow-lg hover:scale-[1.02] transition-transform">
              Search Hotels
            </button>
          </div>

          {/* Filter Section */}
          <div className="mt-8 pt-8 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-8">
              {/* Star Rating Filter */}
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-navy/40 uppercase tracking-widest flex items-center gap-2">
                  <Star className="w-3 h-3" /> Rating
                </span>
                <div className="flex gap-2">
                  {[3, 4, 5].map(star => (
                    <button
                      key={star}
                      onClick={() => {
                        if (starFilter.includes(star)) setStarFilter(starFilter.filter(s => s !== star));
                        else setStarFilter([...starFilter, star]);
                      }}
                      className={cn(
                        "px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5",
                        starFilter.includes(star) 
                          ? "bg-navy border-navy text-white shadow-lg" 
                          : "bg-white border-slate-200 text-navy/60 hover:border-navy/20"
                      )}
                    >
                      {star} <Star className={cn("w-3 h-3", starFilter.includes(star) ? "fill-white" : "fill-navy/20")} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="flex-1 max-w-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-navy/40 uppercase tracking-widest flex items-center gap-2">
                    <Filter className="w-3 h-3" /> Price Range
                  </span>
                  <span className="text-xs font-bold text-navy">Up to ₹{priceRange.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="5000" 
                  max="100000" 
                  step="5000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-navy"
                />
              </div>

              {/* Sort Controls */}
              <div className="ml-auto flex items-center gap-4">
                <span className="text-[10px] font-bold text-navy/40 uppercase tracking-widest">Sort By</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-slate-50 border-none rounded-xl px-4 py-2 text-xs font-bold text-navy focus:ring-2 focus:ring-gold/20 outline-none cursor-pointer"
                >
                  <option value="default">Recommended</option>
                  <option value="price">Lowest Price</option>
                  <option value="rating">Best Rated</option>
                </select>

                <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={cn("p-1.5 rounded-lg transition-all", viewMode === 'grid' ? "bg-white text-navy shadow-sm" : "text-navy/40 hover:text-navy")}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={cn("p-1.5 rounded-lg transition-all", viewMode === 'list' ? "bg-white text-navy shadow-sm" : "text-navy/40 hover:text-navy")}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Hotel Grid */}
          <main className={cn("grid gap-8", viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1")}>
            {loading ? (
              [1, 2, 4].map(i => (
                <div key={i} className="bg-white rounded-3xl h-[450px] animate-pulse shadow-sm border border-slate-100" />
              ))
            ) : (
              sortedHotels.map((hotel) => (
                <motion.div 
                  key={hotel.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group",
                    viewMode === 'list' && "flex flex-col md:flex-row"
                  )}
                >
                  <div className={cn("relative", viewMode === 'grid' ? "h-64" : "h-64 md:h-auto md:w-80")}>
                    <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-navy/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                      {hotel.type}
                    </div>
                    <button className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-navy hover:text-red-500 transition-colors shadow-lg">
                      <Star className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-1 text-navy mb-2">
                      {[...Array(hotel.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                      <span className="text-[10px] font-bold text-navy/40 ml-2 uppercase">({hotel.reviews.toLocaleString()} Reviews)</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-navy mb-1">{hotel.name}</h3>
                    <div className="flex items-center gap-1 text-navy/60 text-xs mb-4">
                      <MapPin className="w-3 h-3" /> {hotel.location}
                    </div>

                    <div className="flex flex-wrap gap-3 mb-6">
                      {hotel.amenities.slice(0, 4).map(amenity => {
                        const Icon = amenityIcons[amenity] || Info;
                        return (
                          <div key={amenity} className="flex items-center gap-1.5 text-navy/60">
                            <Icon className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">{amenity}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-100">
                      <div>
                        <span className="text-[10px] text-navy/40 font-bold uppercase block">Price per night</span>
                        <span className="text-2xl font-bold text-navy">₹{hotel.pricePerNight.toLocaleString()}</span>
                      </div>
                      <button 
                        onClick={() => setSelectedHotel(hotel)}
                        className="gold-gradient px-6 py-2.5 rounded-xl text-white text-sm font-bold shadow-lg hover:scale-105 transition-transform"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </main>
        </div>
      </div>

      {/* Hotel Detail Modal */}
      <AnimatePresence>
        {selectedHotel && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedHotel(null)}
              className="absolute inset-0 bg-navy/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-5xl max-h-[90vh] rounded-[40px] overflow-hidden shadow-2xl flex flex-col"
            >
              <button 
                onClick={() => setSelectedHotel(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="h-[400px] md:h-full">
                    <img src={selectedHotel.images[0]} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8 md:p-12">
                    <div className="flex items-center gap-1 text-navy mb-4">
                      {[...Array(selectedHotel.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                      <span className="text-xs font-bold text-navy/40 ml-2 uppercase tracking-widest">Luxury {selectedHotel.type}</span>
                    </div>
                    <h2 className="text-4xl font-serif font-bold text-navy mb-4">{selectedHotel.name}</h2>
                    <p className="text-navy/60 text-sm leading-relaxed mb-8">
                      {selectedHotel.description} Experience world-class service and unparalleled comfort in the heart of {selectedHotel.city}.
                    </p>

                    <div className="grid grid-cols-2 gap-6 mb-10">
                      {selectedHotel.amenities.map(amenity => {
                        const Icon = amenityIcons[amenity] || Info;
                        return (
                          <div key={amenity} className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-navy">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-bold text-navy uppercase tracking-wider">{amenity}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="bg-slate-50 rounded-3xl p-6 mb-8 border border-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-bold text-navy/60">Standard Luxury Room</span>
                        <span className="text-xl font-bold text-navy">₹{selectedHotel.pricePerNight.toLocaleString()} / night</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600 text-xs font-bold mb-6">
                        <CheckCircle2 className="w-4 h-4" /> Free Cancellation before 24 hours
                      </div>
                      <button 
                        onClick={() => handleBookNow(selectedHotel)}
                        className="w-full gold-gradient py-4 rounded-2xl text-white font-bold shadow-xl hover:scale-[1.02] transition-transform"
                      >
                        Confirm Booking
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
