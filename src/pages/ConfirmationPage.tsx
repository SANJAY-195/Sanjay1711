import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, Plane, Hotel, 
  Briefcase, Calendar, MapPin,
  Download, Share2, ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { format } from 'date-fns';
import { cn } from '../types';

export const ConfirmationPage = () => {
  const { id } = useParams();
  const { bookings } = useAppContext();
  const booking = bookings.find(b => b.id === id);

  if (!booking) {
    return (
      <div className="pt-24 pb-20 px-4 text-center">
        <h2 className="text-2xl font-bold text-navy">Booking not found</h2>
        <Link to="/" className="text-gold font-bold mt-4 block underline">Back to Home</Link>
      </div>
    );
  }

  const isFlight = booking.type === 'Flight';
  const isHotel = booking.type === 'Hotel';
  const isPackage = booking.type === 'Package';
  const [showToast, setShowToast] = React.useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const handleDownloadPDF = () => {
    setShowToast({ message: 'Generating PDF ticket...', type: 'info' });
    setTimeout(() => {
      setShowToast({ message: 'Ticket downloaded successfully!', type: 'success' });
      setTimeout(() => setShowToast(null), 3000);
    }, 2000);
  };

  const handleShareBooking = () => {
    if (navigator.share) {
      navigator.share({
        title: `GreyAtlas Booking - ${booking.title}`,
        text: `Check out my luxury booking on GreyAtlas! ID: GA-${id}`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      setShowToast({ message: 'Booking link copied to clipboard!', type: 'success' });
      navigator.clipboard.writeText(window.location.href);
      setTimeout(() => setShowToast(null), 3000);
    }
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-slate-50 min-h-screen relative">
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={cn(
              "fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-2xl shadow-2xl text-white font-bold flex items-center gap-3",
              showToast.type === 'success' ? "bg-green-600" : "bg-navy"
            )}
          >
            {showToast.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <Download className="w-5 h-5 animate-bounce" />}
            {showToast.message}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="max-w-3xl mx-auto">
        {/* Success Animation */}
        <div className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 12, stiffness: 200 }}
            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-200"
          >
            <CheckCircle2 className="text-white w-12 h-12" />
          </motion.div>
          <h1 className="text-4xl font-serif font-bold text-navy mb-2">Booking Confirmed!</h1>
          <p className="text-navy/60">Your luxury journey is all set. We've sent the details to your email.</p>
        </div>

        {/* E-Ticket Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100 mb-10"
        >
          {/* Ticket Header */}
          <div className="navy-gradient p-8 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 navy-gradient border border-white/20 rounded-xl flex items-center justify-center">
                <Plane className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block">Booking ID</span>
                <span className="text-xl font-bold tracking-tight">GA-{id || '882910'}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block">Status</span>
              <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold uppercase">Confirmed</span>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Traveller</label>
                  <p className="text-lg font-bold text-navy">{booking.passengers[0].name}</p>
                </div>
                {isFlight && (
                  <div>
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Flight</label>
                    <p className="text-lg font-bold text-navy">{booking.item.airline} {booking.item.flightNumber}</p>
                    <p className="text-sm text-navy/60">{booking.item.location}</p>
                  </div>
                )}
                {isHotel && (
                  <div>
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Hotel</label>
                    <p className="text-lg font-bold text-navy">{booking.item.name}</p>
                    <p className="text-sm text-navy/60">{booking.item.location}</p>
                  </div>
                )}
                {isPackage && (
                  <div>
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Package</label>
                    <p className="text-lg font-bold text-navy">{booking.item.name}</p>
                    <p className="text-sm text-navy/60">{booking.item.location}</p>
                  </div>
                )}
              </div>
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Date & Time</label>
                  <p className="text-lg font-bold text-navy">
                    {isFlight && booking.item.departure ? format(new Date(booking.item.departure), 'dd MMM yyyy, HH:mm') : booking.date}
                  </p>
                </div>
                {isFlight && (
                  <div>
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Route</label>
                    <p className="text-lg font-bold text-navy">{booking.item.fromCode} → {booking.item.toCode}</p>
                  </div>
                )}
                {isHotel && (
                  <div>
                    <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">City</label>
                    <p className="text-lg font-bold text-navy">{booking.item.city || 'Mumbai'}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleDownloadPDF}
                className="flex-1 flex items-center justify-center gap-2 bg-navy text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-navy/90 transition-all"
              >
                <Download className="w-5 h-5" /> Download PDF
              </button>
              <button 
                onClick={handleShareBooking}
                className="flex-1 flex items-center justify-center gap-2 border border-slate-200 text-navy py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all"
              >
                <Share2 className="w-5 h-5" /> Share Booking
              </button>
            </div>
          </div>
        </motion.div>

        {/* Next Steps */}
        <div className="flex items-center justify-center gap-8">
          <Link to="/bookings" className="text-navy font-bold flex items-center gap-2 hover:text-navy/60 transition-colors">
            View My Bookings <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/" className="text-navy font-bold flex items-center gap-2 hover:text-navy/60 transition-colors">
            Back to Home <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
