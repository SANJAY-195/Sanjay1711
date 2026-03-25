import React from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, Plane, Hotel, 
  MapPin, Calendar, ChevronRight,
  Clock, CheckCircle2, XCircle,
  AlertCircle, Download, Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { cn } from '../types';

export const BookingsPage = () => {
  const { bookings } = useAppContext();
  const [activeTab, setActiveTab] = React.useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  const filteredBookings = bookings.filter(b => {
    if (activeTab === 'upcoming') return b.status === 'Confirmed' || b.status === 'Pending';
    if (activeTab === 'completed') return false; // Mock logic
    if (activeTab === 'cancelled') return b.status === 'Cancelled';
    return true;
  });

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-serif font-bold text-navy mb-2">My Bookings</h1>
          <p className="text-navy/60">Manage your upcoming and past luxury journeys.</p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 p-1 bg-white rounded-2xl shadow-sm border border-slate-100 w-fit mb-10">
          {(['upcoming', 'completed', 'cancelled'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-bold transition-all uppercase tracking-widest",
                activeTab === tab ? "bg-navy text-white shadow-lg" : "text-navy/40 hover:bg-slate-50"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        <div className="space-y-6">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <motion.div 
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[32px] p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="flex items-center gap-6">
                    <div className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner",
                      booking.type === 'Flight' ? "bg-blue-50 text-blue-600" : 
                      booking.type === 'Hotel' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    )}>
                      {booking.type === 'Flight' && <Plane className="w-8 h-8" />}
                      {booking.type === 'Hotel' && <Hotel className="w-8 h-8" />}
                      {booking.type === 'Package' && <Briefcase className="w-8 h-8" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[10px] font-bold text-navy/40 uppercase tracking-widest">Booking ID: {booking.id}</span>
                        <span className={cn(
                          "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                          booking.status === 'Confirmed' ? "bg-green-100 text-green-600" :
                          booking.status === 'Pending' ? "bg-amber-100 text-amber-600" : "bg-red-100 text-red-600"
                        )}>
                          {booking.status}
                        </span>
                      </div>
                      <h3 className="text-xl font-serif font-bold text-navy">
                        {booking.type === 'Flight' ? `${booking.item.fromCode} to ${booking.item.toCode}` : booking.item.name}
                      </h3>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1.5 text-xs text-navy/60">
                          <Calendar className="w-3.5 h-3.5" /> {booking.date}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-navy/60">
                          <MapPin className="w-3.5 h-3.5" /> {booking.type === 'Flight' ? 'Air Travel' : booking.item.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col md:items-end gap-2">
                    <span className="text-2xl font-bold text-navy">₹{booking.totalAmount.toLocaleString()}</span>
                    <div className="flex gap-3">
                      <button className="p-2.5 rounded-xl bg-slate-50 text-navy/60 hover:bg-navy hover:text-white transition-all shadow-sm">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-navy text-white text-sm font-bold shadow-lg hover:scale-105 transition-transform">
                        <Eye className="w-4 h-4" /> View Details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-slate-200">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="text-navy/20 w-10 h-10" />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy mb-2">No bookings found</h3>
              <p className="text-navy/60 mb-8">You haven't made any {activeTab} bookings yet.</p>
              <Link to="/" className="navy-gradient px-8 py-3 rounded-xl text-white font-bold shadow-lg inline-flex items-center gap-2">
                Start Exploring <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="mt-20 bg-navy/10 rounded-[40px] p-10 border border-navy/20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Clock className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-serif font-bold text-navy mb-1">Need to change your plans?</h4>
              <p className="text-navy/60 text-sm">Our 24/7 concierge is here to help with cancellations and modifications.</p>
            </div>
          </div>
          <button className="bg-navy text-white px-8 py-3 rounded-xl font-bold text-sm shadow-xl shrink-0">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};
