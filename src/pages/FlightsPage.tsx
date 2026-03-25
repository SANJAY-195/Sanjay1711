import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Plane, Search, Filter, ArrowRight, 
  Clock, Info, ChevronDown, ChevronUp,
  ArrowUpDown, SlidersHorizontal, MapPin,
  Bell, BellRing, X
} from 'lucide-react';
import { FLIGHTS } from '../data/mockData';
import { Flight } from '../types';
import { format } from 'date-fns';
import { cn } from '../types';

interface PriceAlert {
  id: string;
  flightId: string;
  targetPrice: number;
  airline: string;
}

const CITIES = [
  { name: 'Mumbai', code: 'BOM', country: 'India' },
  { name: 'Delhi', code: 'DEL', country: 'India' },
  { name: 'Chennai', code: 'MAA', country: 'India' },
  { name: 'Bangalore', code: 'BLR', country: 'India' },
  { name: 'Hyderabad', code: 'HYD', country: 'India' },
  { name: 'Kolkata', code: 'CCU', country: 'India' },
  { name: 'Singapore', code: 'SIN', country: 'Singapore' },
  { name: 'Dubai', code: 'DXB', country: 'UAE' },
  { name: 'London', code: 'LHR', country: 'UK' },
  { name: 'New York', code: 'JFK', country: 'USA' },
  { name: 'Paris', code: 'CDG', country: 'France' },
  { name: 'Tokyo', code: 'NRT', country: 'Japan' },
  { name: 'Sydney', code: 'SYD', country: 'Australia' },
  { name: 'Hong Kong', code: 'HKG', country: 'Hong Kong' },
  { name: 'Bangkok', code: 'BKK', country: 'Thailand' },
  { name: 'Doha', code: 'DOH', country: 'Qatar' },
  { name: 'Frankfurt', code: 'FRA', country: 'Germany' },
  { name: 'Amsterdam', code: 'AMS', country: 'Netherlands' },
  { name: 'Istanbul', code: 'IST', country: 'Turkey' },
  { name: 'Seoul', code: 'ICN', country: 'South Korea' },
  { name: 'Toronto', code: 'YYZ', country: 'Canada' },
  { name: 'San Francisco', code: 'SFO', country: 'USA' },
  { name: 'Los Angeles', code: 'LAX', country: 'USA' },
  { name: 'Chicago', code: 'ORD', country: 'USA' },
  { name: 'Rome', code: 'FCO', country: 'Italy' },
  { name: 'Madrid', code: 'MAD', country: 'Spain' },
  { name: 'Zurich', code: 'ZRH', country: 'Switzerland' },
  { name: 'Vienna', code: 'VIE', country: 'Austria' },
  { name: 'Brussels', code: 'BRU', country: 'Belgium' },
  { name: 'Stockholm', code: 'ARN', country: 'Sweden' },
  { name: 'Oslo', code: 'OSL', country: 'Norway' },
  { name: 'Copenhagen', code: 'CPH', country: 'Denmark' },
  { name: 'Helsinki', code: 'HEL', country: 'Finland' },
  { name: 'Moscow', code: 'SVO', country: 'Russia' },
  { name: 'Beijing', code: 'PEK', country: 'China' },
  { name: 'Shanghai', code: 'PVG', country: 'China' },
  { name: 'Kuala Lumpur', code: 'KUL', country: 'Malaysia' },
  { name: 'Jakarta', code: 'CGK', country: 'Indonesia' },
  { name: 'Manila', code: 'MNL', country: 'Philippines' },
  { name: 'Ho Chi Minh City', code: 'SGN', country: 'Vietnam' },
  { name: 'Cairo', code: 'CAI', country: 'Egypt' },
  { name: 'Johannesburg', code: 'JNB', country: 'South Africa' },
  { name: 'Nairobi', code: 'NBO', country: 'Kenya' },
  { name: 'Casablanca', code: 'CMN', country: 'Morocco' },
  { name: 'Rio de Janeiro', code: 'GIG', country: 'Brazil' },
  { name: 'Sao Paulo', code: 'GRU', country: 'Brazil' },
  { name: 'Buenos Aires', code: 'EZE', country: 'Argentina' },
  { name: 'Mexico City', code: 'MEX', country: 'Mexico' },
];

interface LocationPickerProps {
  label: string;
  value: { name: string; code: string; country?: string };
  onChange: (city: { name: string; code: string; country?: string }) => void;
}

const LocationPicker = ({ label, value, onChange }: LocationPickerProps) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [inputValue, setInputValue] = React.useState(`${value.name} (${value.code})`);
  const [suggestions, setSuggestions] = React.useState<{ name: string; code: string; country?: string }[]>([]);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setInputValue(`${value.name} (${value.code})`);
  }, [value]);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsEditing(false);
        setSuggestions([]);
        setInputValue(`${value.name} (${value.code})`);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    
    if (val.length > 0) {
      const filtered = CITIES.filter(city => 
        city.name.toLowerCase().includes(val.toLowerCase()) || 
        city.code.toLowerCase().includes(val.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const handleSelect = (city: { name: string; code: string }) => {
    onChange(city);
    setInputValue(`${city.name} (${city.code})`);
    setSuggestions([]);
    setIsEditing(false);
  };

  return (
    <div ref={containerRef} className="relative text-white min-w-[160px]">
      <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">{label}</span>
      {isEditing ? (
        <div className="relative">
          <input
            autoFocus
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            className="bg-white/10 border border-white/20 rounded-xl px-3 py-1.5 text-lg font-bold w-full focus:outline-none focus:border-white/40 transition-all"
          />
          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl overflow-hidden z-[100] border border-slate-100">
              {suggestions.map((city) => (
                <button
                  key={city.code}
                  onClick={() => handleSelect(city)}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between group"
                >
                  <div>
                    <span className="text-sm font-bold text-navy block">{city.name}</span>
                    <span className="text-[10px] text-navy/40 font-bold uppercase">{city.code} Airport, {city.country}</span>
                  </div>
                  <MapPin className="w-4 h-4 text-navy/20 group-hover:text-navy transition-colors" />
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <button 
          onClick={() => setIsEditing(true)}
          className="text-xl font-bold hover:text-white/80 transition-colors text-left block w-full"
        >
          {value.name} ({value.code})
        </button>
      )}
    </div>
  );
};

const AIRLINES = [
  { name: 'Vistara', logo: 'https://logo.clearbit.com/airvistara.com', country: 'India' },
  { name: 'Air India', logo: 'https://logo.clearbit.com/airindia.in', country: 'India' },
  { name: 'IndiGo', logo: 'https://logo.clearbit.com/goindigo.in', country: 'India' },
  { name: 'SpiceJet', logo: 'https://logo.clearbit.com/spicejet.com', country: 'India' },
  { name: 'Emirates', logo: 'https://logo.clearbit.com/emirates.com', country: 'UAE' },
  { name: 'Qatar Airways', logo: 'https://logo.clearbit.com/qatarairways.com', country: 'Qatar' },
  { name: 'Lufthansa', logo: 'https://logo.clearbit.com/lufthansa.com', country: 'Germany' },
  { name: 'Singapore Airlines', logo: 'https://logo.clearbit.com/singaporeair.com', country: 'Singapore' },
  { name: 'British Airways', logo: 'https://logo.clearbit.com/britishairways.com', country: 'UK' },
  { name: 'Delta Air Lines', logo: 'https://logo.clearbit.com/delta.com', country: 'USA' },
  { name: 'United Airlines', logo: 'https://logo.clearbit.com/united.com', country: 'USA' },
  { name: 'Air France', logo: 'https://logo.clearbit.com/airfrance.com', country: 'France' },
  { name: 'Japan Airlines', logo: 'https://logo.clearbit.com/jal.co.jp', country: 'Japan' },
  { name: 'Qantas', logo: 'https://logo.clearbit.com/qantas.com', country: 'Australia' },
  { name: 'Cathay Pacific', logo: 'https://logo.clearbit.com/cathaypacific.com', country: 'Hong Kong' },
  { name: 'Thai Airways', logo: 'https://logo.clearbit.com/thaiairways.com', country: 'Thailand' },
  { name: 'KLM', logo: 'https://logo.clearbit.com/klm.com', country: 'Netherlands' },
  { name: 'Turkish Airlines', logo: 'https://logo.clearbit.com/turkishairlines.com', country: 'Turkey' },
  { name: 'Korean Air', logo: 'https://logo.clearbit.com/koreanair.com', country: 'South Korea' },
  { name: 'Air Canada', logo: 'https://logo.clearbit.com/aircanada.com', country: 'Canada' },
];

export const FlightsPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(true);
  const [expandedFlight, setExpandedFlight] = React.useState<string | null>(null);
  const [flights, setFlights] = React.useState<Flight[]>([]);
  const [filteredFlights, setFilteredFlights] = React.useState<Flight[]>([]);
  const [fromCity, setFromCity] = React.useState({ name: 'Mumbai', code: 'BOM', country: 'India' });
  const [toCity, setToCity] = React.useState({ name: 'Delhi', code: 'DEL', country: 'India' });
  const [selectedClass, setSelectedClass] = React.useState<'Economy' | 'First Class' | 'Business'>('Economy');
  const [priceAlerts, setPriceAlerts] = React.useState<PriceAlert[]>([]);
  const [alertFlightId, setAlertFlightId] = React.useState('');
  const [alertPrice, setAlertPrice] = React.useState(5000);
  const [notifications, setNotifications] = React.useState<{ id: string; message: string }[]>([]);

  const handleSwapLocations = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const addNotification = (message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const handleSetPriceAlert = (flightId?: string, airline?: string, currentPrice?: number) => {
    const id = flightId || alertFlightId;
    const target = currentPrice ? Math.floor(currentPrice * 0.9) : alertPrice;
    const name = airline || 'Flight';

    if (!id) {
      addNotification('Please enter a Flight ID');
      return;
    }

    const newAlert: PriceAlert = {
      id: Math.random().toString(36).substr(2, 9),
      flightId: id,
      targetPrice: target,
      airline: name
    };

    setPriceAlerts(prev => [...prev, newAlert]);
    addNotification(`Price alert set for ${id} at ₹${target.toLocaleString()}`);

    // Check if alert should trigger immediately (simulated)
    const flight = flights.find(f => f.flightNumber === id || f.id === id);
    if (flight && flight.price <= target) {
      setTimeout(() => {
        addNotification(`🔥 ALERT: ${flight.airline} (${flight.flightNumber}) is now ₹${flight.price.toLocaleString()}!`);
      }, 1500);
    }
  };

  const fetchFlights = async (from: string, to: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/flights?from=${from}&to=${to}`);
      if (!response.ok) throw new Error('Failed to fetch flights');
      const data = await response.json();
      setFlights(data);
      setFilteredFlights(data);
    } catch (error) {
      console.error('Error fetching flights:', error);
      addNotification('Failed to load flights. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchFlights(fromCity.name, toCity.name);
  }, []);

  const handleSearch = () => {
    fetchFlights(fromCity.name, toCity.name);
  };

  const getPriceMultiplier = (seatClass: string) => {
    switch (seatClass) {
      case 'First Class': return 2.5;
      case 'Business': return 4.0;
      default: return 1.0;
    }
  };

  const handleBookNow = (flight: Flight) => {
    navigate('/checkout', { state: { bookingType: 'flight', item: flight } });
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-slate-50 min-h-screen relative">
      {/* Notifications Overlay */}
      <div className="fixed top-24 right-8 z-[100] space-y-3 pointer-events-none">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="bg-navy text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3 pointer-events-auto min-w-[300px]"
            >
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <Bell className="w-4 h-4 text-gold" />
              </div>
              <p className="text-sm font-bold">{n.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Search Summary Bar */}
        <div className="bg-navy rounded-3xl p-6 mb-8 shadow-xl flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <LocationPicker 
              label="From" 
              value={fromCity} 
              onChange={setFromCity} 
            />
            
            <button 
              onClick={handleSwapLocations}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all hover:rotate-180"
              title="Swap Locations"
            >
              <ArrowUpDown className="text-white w-5 h-5" />
            </button>

            <LocationPicker 
              label="To" 
              value={toCity} 
              onChange={setToCity} 
            />
          </div>
          <button 
            onClick={handleSearch}
            className="navy-gradient px-12 py-4 rounded-2xl text-white font-bold shadow-lg hover:scale-105 transition-all"
          >
            Search Flights
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif font-bold text-navy text-lg">Filters</h3>
                <button className="text-navy/60 text-xs font-bold uppercase hover:text-navy transition-colors">Clear All</button>
              </div>

              <div className="space-y-8">
                {/* Price Range */}
                <div>
                  <label className="text-xs font-bold text-navy/40 uppercase tracking-widest block mb-4">Price Range</label>
                  <input type="range" className="w-full accent-navy" min="2000" max="150000" />
                  <div className="flex justify-between mt-2 text-xs font-bold text-navy">
                    <span>₹2,000</span>
                    <span>₹1,50,000</span>
                  </div>
                </div>

                {/* Class */}
                <div>
                  <label className="text-xs font-bold text-navy/40 uppercase tracking-widest block mb-4">Class</label>
                  <div className="space-y-3">
                    {['Economy', 'First Class', 'Business'].map(seatClass => (
                      <label key={seatClass} className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="seatClass"
                          checked={selectedClass === seatClass}
                          onChange={() => setSelectedClass(seatClass as any)}
                          className="w-4 h-4 border-slate-300 text-navy focus:ring-navy" 
                        />
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-navy/70 group-hover:text-navy transition-colors">{seatClass}</span>
                          <span className="text-[10px] text-navy/40 uppercase font-bold">
                            {seatClass === 'Economy' ? 'Affordable' : seatClass === 'First Class' ? 'High Price' : 'Very High Price'}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Airlines */}
                <div>
                  <label className="text-xs font-bold text-navy/40 uppercase tracking-widest block mb-4">Airlines</label>
                  <div className="space-y-3">
                    {['Vistara', 'Air India', 'IndiGo', 'SpiceJet', 'Emirates'].map(airline => (
                      <label key={airline} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-navy focus:ring-navy" />
                        <span className="text-sm text-navy/70 group-hover:text-navy transition-colors">{airline}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Stops */}
                <div>
                  <label className="text-xs font-bold text-navy/40 uppercase tracking-widest block mb-4">Stops</label>
                  <div className="flex flex-wrap gap-2">
                    {['Non-stop', '1 Stop', '2+ Stops'].map(stop => (
                      <button key={stop} className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-navy hover:border-navy hover:bg-navy hover:text-white transition-all">
                        {stop}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Price Alert */}
            <div className="bg-navy/5 border border-navy/10 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center text-white">
                  <Bell className="w-5 h-5" />
                </div>
                <h4 className="font-serif font-bold text-navy">Price Alert</h4>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Flight ID / Number</label>
                  <input 
                    type="text" 
                    placeholder="e.g. UK-944"
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-navy"
                    value={alertFlightId}
                    onChange={(e) => setAlertFlightId(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Target Price (₹)</label>
                  <input 
                    type="number" 
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-navy"
                    value={alertPrice}
                    onChange={(e) => setAlertPrice(Number(e.target.value))}
                  />
                </div>
                <button 
                  onClick={() => handleSetPriceAlert()}
                  className="w-full py-3 rounded-xl bg-navy text-white text-xs font-bold hover:bg-navy/90 transition-all shadow-lg"
                >
                  Enable Alert
                </button>
              </div>

              {priceAlerts.length > 0 && (
                <div className="mt-6 pt-6 border-t border-navy/10">
                  <h5 className="text-[10px] font-bold text-navy/40 uppercase tracking-widest mb-3">Active Alerts</h5>
                  <div className="space-y-2">
                    {priceAlerts.map(alert => (
                      <div key={alert.id} className="bg-white p-3 rounded-xl border border-slate-100 flex items-center justify-between group">
                        <div>
                          <p className="text-xs font-bold text-navy">{alert.flightId}</p>
                          <p className="text-[10px] text-navy/60">Target: ₹{alert.targetPrice.toLocaleString()}</p>
                        </div>
                        <button 
                          onClick={() => setPriceAlerts(prev => prev.filter(a => a.id !== alert.id))}
                          className="text-navy/20 hover:text-red-500 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Results List */}
          <main className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-navy/60 font-medium">{filteredFlights.length} Flights found</p>
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-navy/40 uppercase">Sort by:</span>
                <select className="bg-transparent text-sm font-bold text-navy focus:outline-none cursor-pointer">
                  <option>Cheapest First</option>
                  <option>Fastest First</option>
                  <option>Earliest Departure</option>
                </select>
              </div>
            </div>

            {loading ? (
              // Skeleton Loaders
              [1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 animate-pulse">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-xl" />
                      <div className="space-y-2">
                        <div className="w-24 h-4 bg-slate-100 rounded" />
                        <div className="w-16 h-3 bg-slate-100 rounded" />
                      </div>
                    </div>
                    <div className="flex items-center gap-12">
                      <div className="w-20 h-8 bg-slate-100 rounded" />
                      <div className="w-20 h-8 bg-slate-100 rounded" />
                    </div>
                    <div className="w-24 h-10 bg-slate-100 rounded" />
                  </div>
                </div>
              ))
            ) : (
              filteredFlights.map((flight) => (
                <motion.div 
                  key={flight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Airline Info */}
                    <div className="flex items-center gap-4 w-full md:w-auto">
                      <div className="w-12 h-12 bg-navy/5 rounded-2xl flex items-center justify-center border border-navy/10">
                        <Plane className="w-6 h-6 text-navy/40 -rotate-45" />
                      </div>
                      <div>
                        <h4 className="font-bold text-navy">{flight.airline}</h4>
                        <span className="text-xs text-navy/40 font-bold uppercase">{flight.flightNumber}</span>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="flex items-center gap-8 flex-1 justify-center">
                      <div className="text-center">
                        <span className="text-2xl font-bold text-navy">{format(new Date(flight.departure), 'HH:mm')}</span>
                        <span className="text-[10px] font-bold text-navy/40 uppercase block">{flight.fromCode}</span>
                      </div>
                      <div className="flex flex-col items-center gap-1 flex-1 max-w-[120px]">
                        <span className="text-[10px] font-bold text-navy/40 uppercase">{flight.duration}</span>
                        <div className="relative w-full h-[2px] bg-slate-200">
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-navy" />
                          <Plane className="absolute -right-1 top-1/2 -translate-y-1/2 text-navy w-3 h-3 rotate-90" />
                        </div>
                        <span className="text-[10px] font-bold text-navy/60 uppercase">{flight.stops === 0 ? 'Non-stop' : `${flight.stops} Stop`}</span>
                      </div>
                      <div className="text-center">
                        <span className="text-2xl font-bold text-navy">{format(new Date(flight.arrival), 'HH:mm')}</span>
                        <span className="text-[10px] font-bold text-navy/40 uppercase block">{flight.toCode}</span>
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="flex flex-col items-end gap-2 w-full md:w-auto">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleSetPriceAlert(flight.flightNumber, flight.airline, flight.price * getPriceMultiplier(selectedClass))}
                          className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-navy/40 hover:text-navy hover:border-navy transition-all"
                          title="Set Price Alert"
                        >
                          <BellRing className="w-4 h-4" />
                        </button>
                        <span className="text-2xl font-bold text-navy">₹{(flight.price * getPriceMultiplier(selectedClass)).toLocaleString()}</span>
                      </div>
                      <span className="text-[10px] font-bold text-navy/40 uppercase">{selectedClass}</span>
                      <button 
                        onClick={() => handleBookNow({ ...flight, price: flight.price * getPriceMultiplier(selectedClass) })}
                        className="navy-gradient px-8 py-2.5 rounded-xl text-white font-bold text-sm shadow-lg hover:scale-105 transition-transform"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>

                  {/* Expandable Info */}
                  <div className="bg-slate-50/50 border-t border-slate-100 px-8 py-3 flex items-center justify-between">
                    <button 
                      onClick={() => setExpandedFlight(expandedFlight === flight.id ? null : flight.id)}
                      className="text-xs font-bold text-navy/60 flex items-center gap-1 hover:underline"
                    >
                      Flight Details {expandedFlight === flight.id ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>
                    <div className="flex gap-4">
                      <span className="text-[10px] font-bold text-navy/40 uppercase flex items-center gap-1"><Clock className="w-3 h-3" /> Refundable</span>
                      <span className="text-[10px] font-bold text-navy/40 uppercase flex items-center gap-1"><Info className="w-3 h-3" /> Free Meals</span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedFlight === flight.id && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-white border-t border-slate-100"
                      >
                        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                          <div>
                            <h5 className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-4">Baggage Info</h5>
                            <ul className="space-y-2 text-sm text-navy/70">
                              <li className="flex justify-between"><span>Check-in:</span> <span className="font-bold">15 KG</span></li>
                              <li className="flex justify-between"><span>Cabin:</span> <span className="font-bold">7 KG</span></li>
                            </ul>
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-4">Cancellation Policy</h5>
                            <p className="text-xs text-navy/60 leading-relaxed">
                              Cancellation fee starts from ₹3,000 if cancelled 24 hours before departure. No refunds for no-shows.
                            </p>
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-4">Amenities</h5>
                            <div className="flex flex-wrap gap-2">
                              {['USB Port', 'Leg Room', 'In-flight Ent.'].map(tag => (
                                <span key={tag} className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-navy/60">{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
