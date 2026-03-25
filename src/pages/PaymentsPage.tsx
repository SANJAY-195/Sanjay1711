import React from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, ArrowUpRight, ArrowDownLeft, 
  Download, Filter, Search, 
  CheckCircle2, XCircle, Clock,
  PieChart, TrendingUp, Wallet
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { cn } from '../types';

export const PaymentsPage = () => {
  const { payments } = useAppContext();

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold text-navy mb-2">Payment History</h1>
            <p className="text-navy/60">Track your transactions and luxury spending.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 text-navy/60 hover:text-navy transition-all">
              <Download className="w-5 h-5" />
            </button>
            <button className="navy-gradient px-8 py-3 rounded-xl text-white font-bold text-sm shadow-lg">
              Export CSV
            </button>
          </div>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            { label: 'Total Spent', value: '₹2,45,000', icon: Wallet, color: 'bg-navy' },
            { label: 'AtlasPoints', value: '1,250', icon: TrendingUp, color: 'bg-navy/80' },
            { label: 'Active Bookings', value: '3', icon: PieChart, color: 'bg-blue-600' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">{stat.label}</span>
                <span className="text-3xl font-bold text-navy">{stat.value}</span>
              </div>
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg", stat.color)}>
                <stat.icon className="w-7 h-7" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h3 className="text-xl font-serif font-bold text-navy">Recent Transactions</h3>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search by ID or booking..." 
                  className="bg-slate-50 border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-navy"
                />
              </div>
              <button className="flex items-center gap-2 text-xs font-bold text-navy/60 hover:text-navy transition-all">
                <Filter className="w-4 h-4" /> Filter
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50">
                  <th className="px-8 py-4 text-[10px] font-bold text-navy/40 uppercase tracking-widest">Transaction ID</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-navy/40 uppercase tracking-widest">Date & Time</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-navy/40 uppercase tracking-widest">Method</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-navy/40 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-navy/40 uppercase tracking-widest">Amount</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-navy/40 uppercase tracking-widest">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payments.length > 0 ? (
                  payments.map((payment) => (
                    <tr key={payment.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <span className="text-sm font-bold text-navy">#{payment.id}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="text-sm text-navy font-medium">{payment.date}</span>
                          <span className="text-[10px] text-navy/40 font-bold">10:30 AM</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-navy/40" />
                          <span className="text-sm text-navy/70">{payment.method}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1.5 w-fit",
                          payment.status === 'Success' ? "bg-green-100 text-green-600" :
                          payment.status === 'Failed' ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"
                        )}>
                          {payment.status === 'Success' && <CheckCircle2 className="w-3 h-3" />}
                          {payment.status === 'Failed' && <XCircle className="w-3 h-3" />}
                          {payment.status === 'Refunded' && <Clock className="w-3 h-3" />}
                          {payment.status}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-bold text-navy">₹{payment.amount.toLocaleString()}</span>
                      </td>
                      <td className="px-8 py-6">
                        <button className="text-navy text-xs font-bold hover:underline">View Receipt</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                          <ArrowUpRight className="text-navy/20 w-8 h-8" />
                        </div>
                        <p className="text-navy/60 text-sm">No transactions found.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
