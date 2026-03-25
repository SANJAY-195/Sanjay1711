import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plane, Hotel, Briefcase, Map, 
  User, Search, Menu, X, 
  CreditCard, LogOut, Settings,
  Compass, Heart, Bell, CheckCircle2
} from 'lucide-react';
import { cn } from '../types';
import { useAppContext } from '../context/AppContext';

export const Navbar = () => {
  const { user, setUser, toggleDarkMode, isDarkMode, bookings, removeBooking, refundToWallet } = useAppContext();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Flights', path: '/flights', icon: Plane },
    { name: 'Hotels', path: '/hotels', icon: Hotel },
    { name: 'Packages', path: '/packages', icon: Briefcase },
    { name: 'Wallet', path: '/wallet', icon: CreditCard },
  ];

  const [cancellingBooking, setCancellingBooking] = React.useState<string | null>(null);
  const [refundMethod, setRefundMethod] = React.useState<'account' | 'wallet' | null>(null);
  const [showRefundMessage, setShowRefundMessage] = React.useState(false);

  const handleCancelClick = (e: React.MouseEvent, bookingId: string) => {
    e.stopPropagation();
    setCancellingBooking(bookingId);
  };

  const confirmCancellation = () => {
    if (!cancellingBooking || !refundMethod) return;
    
    const booking = bookings.find(b => b.id === cancellingBooking);
    if (booking) {
      if (refundMethod === 'wallet') {
        refundToWallet(booking.totalAmount);
      }
      removeBooking(cancellingBooking);
    }
    
    if (refundMethod === 'account') {
      setShowRefundMessage(true);
      setTimeout(() => {
        setShowRefundMessage(false);
        setCancellingBooking(null);
        setRefundMethod(null);
      }, 3000);
    } else {
      setCancellingBooking(null);
      setRefundMethod(null);
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-black/90 backdrop-blur-md shadow-xl py-3" : "bg-black py-5"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 navy-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
            <Plane className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-serif font-bold text-white tracking-tight">
            GreyAtlas
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-white flex items-center gap-2",
                location.pathname === link.path ? "text-white underline underline-offset-8" : "text-white/80"
              )}
            >
              <link.icon className="w-4 h-4" />
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-white/10 text-white transition-colors"
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="relative group">
                <button className="text-white/80 hover:text-white transition-colors p-2">
                  <Bell className="w-5 h-5" />
                  {bookings.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </button>
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl py-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 z-[60]">
                  <div className="px-4 mb-3 flex items-center justify-between">
                    <h4 className="font-serif font-bold text-navy">Recent Bookings</h4>
                    <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full font-bold text-navy/40 uppercase tracking-widest">{bookings.length} Total</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto px-2">
                    {bookings.length > 0 ? (
                      bookings.map((booking) => (
                        <div key={booking.id} className="p-3 hover:bg-slate-50 rounded-xl transition-colors group/item flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-navy">
                              {booking.type === 'flight' ? <Plane className="w-5 h-5" /> : <Hotel className="w-5 h-5" />}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-navy truncate w-32">{booking.title}</p>
                              <p className="text-[10px] text-navy/40">{booking.date}</p>
                            </div>
                          </div>
                          <button 
                            onClick={(e) => handleCancelClick(e, booking.id)}
                            className="p-2 text-navy/20 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover/item:opacity-100"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 text-center">
                        <p className="text-xs text-navy/40">No active bookings</p>
                      </div>
                    )}
                  </div>
                  <hr className="my-3 border-slate-100" />
                  <Link to="/bookings" className="block text-center text-xs font-bold text-navy hover:underline">View All Bookings</Link>
                </div>
              </div>

              {/* Cancellation Dialog */}
              <AnimatePresence>
                {cancellingBooking && (
                  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                      onClick={() => !showRefundMessage && setCancellingBooking(null)}
                    />
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="relative bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
                    >
                      {showRefundMessage ? (
                        <div className="text-center py-4">
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 className="text-green-600 w-8 h-8" />
                          </div>
                          <h3 className="text-xl font-bold text-navy mb-2">Refund Initiated</h3>
                          <p className="text-navy/60 text-sm">The amount will take 24hrs to be refunded to your account.</p>
                        </div>
                      ) : (
                        <>
                          <h3 className="text-2xl font-serif font-bold text-navy mb-4">Cancel Booking?</h3>
                          <p className="text-navy/60 text-sm mb-8">Where would you like the refund to be processed?</p>
                          
                          <div className="grid grid-cols-1 gap-4 mb-8">
                            <button 
                              onClick={() => setRefundMethod('account')}
                              className={cn(
                                "p-4 rounded-2xl border-2 transition-all flex items-center justify-between",
                                refundMethod === 'account' ? "border-navy bg-navy/5" : "border-slate-100 hover:border-navy/20"
                              )}
                            >
                              <div className="flex items-center gap-3">
                                <CreditCard className="w-5 h-5 text-navy" />
                                <div className="text-left">
                                  <p className="text-sm font-bold text-navy">Original Account</p>
                                  <p className="text-[10px] text-navy/40">Takes up to 24 hours</p>
                                </div>
                              </div>
                              {refundMethod === 'account' && <CheckCircle2 className="w-5 h-5 text-navy" />}
                            </button>
                            
                            <button 
                              onClick={() => setRefundMethod('wallet')}
                              className={cn(
                                "p-4 rounded-2xl border-2 transition-all flex items-center justify-between",
                                refundMethod === 'wallet' ? "border-navy bg-navy/5" : "border-slate-100 hover:border-navy/20"
                              )}
                            >
                              <div className="flex items-center gap-3">
                                <Briefcase className="w-5 h-5 text-navy" />
                                <div className="text-left">
                                  <p className="text-sm font-bold text-navy">GreyAtlas Wallet</p>
                                  <p className="text-[10px] text-navy/40">Instant refund</p>
                                </div>
                              </div>
                              {refundMethod === 'wallet' && <CheckCircle2 className="w-5 h-5 text-navy" />}
                            </button>
                          </div>

                          <div className="flex gap-4">
                            <button 
                              onClick={() => setCancellingBooking(null)}
                              className="flex-1 py-3 rounded-xl font-bold text-navy/60 hover:bg-slate-50 transition-colors"
                            >
                              Go Back
                            </button>
                            <button 
                              disabled={!refundMethod}
                              onClick={confirmCancellation}
                              className="flex-1 navy-gradient text-white py-3 rounded-xl font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              Confirm
                            </button>
                          </div>
                        </>
                      )}
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
              <div className="relative group">
                <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-all border border-white/10">
                  <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-sm">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-white">{user.name.split(' ')[0]}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0">
                  <Link to="/bookings" className="flex items-center gap-2 px-4 py-2 text-sm text-navy hover:bg-slate-100">
                    <Briefcase className="w-4 h-4" /> My Bookings
                  </Link>
                  <Link to="/payments" className="flex items-center gap-2 px-4 py-2 text-sm text-navy hover:bg-slate-100">
                    <CreditCard className="w-4 h-4" /> Payments
                  </Link>
                  <hr className="my-1 border-slate-100" />
                  <button 
                    onClick={() => setUser(null)}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="gold-gradient text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg hover:shadow-gold/20 transition-all hover:scale-105"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-navy border-t border-white/10 p-4 shadow-2xl"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white/80 hover:text-gold flex items-center gap-3 py-2 border-b border-white/5"
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            ))}
            {!user && (
              <Link 
                to="/login" 
                className="gold-gradient text-white text-center py-3 rounded-xl font-bold mt-2"
              >
                Sign In
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-20 pb-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 gold-gradient rounded-lg flex items-center justify-center">
              <Plane className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-serif font-bold text-white">
              Grey<span className="text-gold">Atlas</span>
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed mb-6">
            Experience the world in unparalleled luxury. From private jets to exclusive resorts, we curate journeys that define excellence.
          </p>
          <div className="flex gap-4">
            {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
              <a key={social} href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-colors">
                <span className="sr-only">{social}</span>
                <div className="w-4 h-4 bg-white/40 rounded-sm" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6 text-gold">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/flights" className="hover:text-white transition-colors">Flights</Link></li>
            <li><Link to="/hotels" className="hover:text-white transition-colors">Hotels</Link></li>
            <li><Link to="/packages" className="hover:text-white transition-colors">Holiday Packages</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6 text-gold">Support</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6 text-gold">Newsletter</h4>
          <p className="text-sm text-white/60 mb-4">Subscribe to receive exclusive travel deals and luxury inspiration.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-gold"
            />
            <button className="gold-gradient px-4 py-2 rounded-lg text-sm font-bold">Join</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4 text-xs text-white/40">
        <p>© 2026 GreyAtlas Premium Travel. All rights reserved.</p>
        <div className="flex gap-6">
          <span>English (US)</span>
          <span>INR (₹)</span>
        </div>
      </div>
    </footer>
  );
};
