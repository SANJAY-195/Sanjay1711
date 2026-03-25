import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plane, Hotel, Briefcase, Compass, 
  MapPin, Calendar, Users, ArrowRight,
  Star, Shield, Clock, Award, Search
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { FLIGHTS, HOTELS, PACKAGES, DESTINATIONS } from '../data/mockData';
import { cn } from '../types';

export const HomePage = () => {
  const [activeTab, setActiveTab] = React.useState('flights');

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 navy-gradient">
          <div className="absolute inset-0 opacity-30">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <motion.path
                d="M0 50 Q 25 40 50 50 T 100 50"
                stroke="white"
                strokeWidth="0.1"
                fill="none"
                animate={{ d: ["M0 50 Q 25 40 50 50 T 100 50", "M0 50 Q 25 60 50 50 T 100 50", "M0 50 Q 25 40 50 50 T 100 50"] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>
          </div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center mix-blend-overlay opacity-40" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight"
          >
            Your World. Your Journey. <br />
            <span className="text-white italic">Your Way.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 mb-12 font-light tracking-wide"
          >
            Discover curated luxury experiences across the globe with GreyAtlas.
          </motion.p>

          {/* Search Bar Widget */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-3xl p-2 md:p-4 max-w-5xl mx-auto shadow-2xl"
          >
            {/* Tabs */}
            <div className="flex items-center gap-2 mb-4 p-1 bg-slate-100/50 rounded-2xl w-fit mx-auto md:mx-0">
              {[
                { id: 'flights', icon: Plane, label: 'Flights', color: 'bg-navy' },
                { id: 'hotels', icon: Hotel, label: 'Hotels', color: 'bg-navy/80' },
                { id: 'packages', icon: Briefcase, label: 'Packages', color: 'bg-navy/60' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all ${
                    activeTab === tab.id 
                      ? `${tab.color} text-white shadow-xl scale-105` 
                      : 'text-navy/60 hover:bg-white/50'
                  }`}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                    activeTab === tab.id ? "bg-white/20" : "bg-slate-200"
                  )}>
                    <tab.icon className={cn("w-5 h-5", activeTab === tab.id ? "text-white" : "text-navy/40")} />
                  </div>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Search Form Content */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-2">
              {activeTab === 'flights' && (
                <>
                  <div className="text-left">
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-2">From</label>
                    <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <MapPin className="text-navy w-4 h-4" />
                      <input type="text" placeholder="Mumbai (BOM)" className="bg-transparent text-sm font-bold w-full focus:outline-none" />
                    </div>
                  </div>
                  <div className="text-left">
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-2">To</label>
                    <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <MapPin className="text-navy w-4 h-4" />
                      <input type="text" placeholder="London (LHR)" className="bg-transparent text-sm font-bold w-full focus:outline-none" />
                    </div>
                  </div>
                  <div className="text-left">
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-2">Departure</label>
                    <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <Calendar className="text-navy w-4 h-4" />
                      <input type="date" className="bg-transparent text-sm font-bold w-full focus:outline-none" />
                    </div>
                  </div>
                  <div className="flex items-end">
                    <Link to="/flights" className="navy-gradient w-full py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                      Search Flights <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </>
              )}
              {activeTab === 'hotels' && (
                <>
                  <div className="text-left md:col-span-2">
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-2">Destination</label>
                    <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <MapPin className="text-navy w-4 h-4" />
                      <input type="text" placeholder="Where are you going?" className="bg-transparent text-sm font-bold w-full focus:outline-none" />
                    </div>
                  </div>
                  <div className="text-left">
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-2">Check-in</label>
                    <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <Calendar className="text-navy w-4 h-4" />
                      <input type="date" className="bg-transparent text-sm font-bold w-full focus:outline-none" />
                    </div>
                  </div>
                  <div className="flex items-end">
                    <Link to="/hotels" className="navy-gradient w-full py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2">
                      Find Hotels <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </>
              )}
              {activeTab === 'packages' && (
                <>
                  <div className="text-left md:col-span-2">
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-2">Destination</label>
                    <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <Compass className="text-navy w-4 h-4" />
                      <input type="text" placeholder="Search holiday packages..." className="bg-transparent text-sm font-bold w-full focus:outline-none" />
                    </div>
                  </div>
                  <div className="text-left">
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-2">Budget Range</label>
                    <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <span className="text-sm font-bold text-navy">₹20k - ₹1L+</span>
                    </div>
                  </div>
                  <div className="flex items-end">
                    <Link to="/packages" className="navy-gradient w-full py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2">
                      View Deals <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose GreyAtlas */}
      <section className="py-20 px-4 md:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-navy mb-4">The GreyAtlas Difference</h2>
            <p className="text-navy/60 max-w-2xl mx-auto">We redefine travel by combining premium service with cutting-edge technology.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Secure Booking', desc: 'Advanced encryption and verified partners for your peace of mind.' },
              { icon: Award, title: 'Premium Support', desc: '24/7 dedicated concierge service for all our luxury travellers.' },
              { icon: Clock, title: 'Real-time Updates', desc: 'Instant notifications for flight changes and booking status.' },
              { icon: Star, title: 'Exclusive Access', desc: 'Members-only deals and early access to luxury property launches.' },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow text-center"
              >
                <div className="w-16 h-16 navy-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <feature.icon className="text-white w-8 h-8" />
                </div>
                <h4 className="text-xl font-serif font-bold text-navy mb-3">{feature.title}</h4>
                <p className="text-navy/60 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Deals Section */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-navy mb-2">Best Package Deals</h2>
              <p className="text-navy/60">Exclusive all-inclusive holidays curated for you.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => (
              <motion.div 
                key={pkg.id}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100"
              >
                <div className="relative h-64">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-navy">
                    {pkg.duration}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 text-navy mb-2">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-xs font-bold text-navy">{pkg.rating} Rating</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-navy mb-4">{pkg.name}</h3>
                  <div className="flex gap-4 mb-6">
                    {pkg.inclusions.map(inc => (
                      <div key={inc} className="flex flex-col items-center gap-1">
                        <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-navy/60">
                          {inc === 'Flight' && <Plane className="w-4 h-4" />}
                          {inc === 'Hotel' && <Hotel className="w-4 h-4" />}
                          {inc === 'Meals' && <Briefcase className="w-4 h-4" />}
                          {inc === 'Transfer' && <MapPin className="w-4 h-4" />}
                        </div>
                        <span className="text-[10px] text-navy/40 font-bold uppercase">{inc}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <div>
                      <span className="text-[10px] text-navy/40 font-bold uppercase block">Starting from</span>
                      <span className="text-2xl font-bold text-navy">₹{pkg.price.toLocaleString()}</span>
                    </div>
                    <Link to={`/packages`} className="navy-gradient px-6 py-2 rounded-xl text-white text-sm font-bold">
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
