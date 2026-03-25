import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, ArrowDownLeft, 
  History, Shield, CreditCard,
  TrendingUp, Gift, Info
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { cn } from '../types';

export const WalletPage = () => {
  const { user } = useAppContext();
  const [activeTab, setActiveTab] = React.useState<'all' | 'refunds' | 'added'>('all');

  const transactions = [
    { id: 't1', type: 'refund', amount: 15000, title: 'Hotel Cancellation Refund', date: '23 Mar 2026', status: 'Completed' },
    { id: 't3', type: 'refund', amount: 4200, title: 'Flight Cancellation Refund', date: '15 Mar 2026', status: 'Completed' },
  ];

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Wallet Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="navy-gradient rounded-[40px] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                      <Wallet className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-serif font-bold">GreyAtlas Wallet</h2>
                      <p className="text-white/60 text-xs">Secure Digital Account</p>
                    </div>
                  </div>
                  <Shield className="w-6 h-6 text-white/20" />
                </div>

                <div className="mb-12">
                  <p className="text-white/60 text-sm font-bold uppercase tracking-widest mb-2">Available Balance</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl md:text-7xl font-bold">₹{(user?.walletBalance || 0).toLocaleString()}</span>
                    <span className="text-xl text-white/40">INR</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Total Refunds', value: '₹19,200', icon: ArrowDownLeft, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Atlas Points', value: '2,450', icon: Gift, color: 'text-gold', bg: 'bg-gold/5' },
                { label: 'Monthly Savings', value: '₹4,500', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
              ].map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * (i + 1) }}
                  className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4"
                >
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", stat.bg, stat.color)}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy/40 uppercase tracking-widest">{stat.label}</p>
                    <p className="text-xl font-bold text-navy">{stat.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Transactions */}
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <History className="w-6 h-6 text-navy" />
                  <h3 className="text-xl font-serif font-bold text-navy">Transaction History</h3>
                </div>
                <div className="flex bg-slate-50 p-1 rounded-xl">
                  {(['all', 'refunds'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        "px-4 py-2 rounded-lg text-xs font-bold capitalize transition-all",
                        activeTab === tab ? "bg-white text-navy shadow-sm" : "text-navy/40 hover:text-navy"
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {transactions.map((t) => (
                  <div key={t.id} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-colors border border-transparent hover:border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        "bg-green-50 text-green-600"
                      )}>
                        <ArrowDownLeft className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-bold text-navy">{t.title}</p>
                        <p className="text-xs text-navy/40">{t.date} • {t.status}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={cn("font-bold text-lg", t.type === 'refund' ? "text-green-600" : "text-navy")}>
                        {t.type === 'refund' ? '+' : ''}₹{t.amount.toLocaleString()}
                      </p>
                      <p className="text-[10px] font-bold text-navy/20 uppercase tracking-widest">Success</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full md:w-80 space-y-8">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h4 className="font-serif font-bold text-navy mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" /> Security Info
              </h4>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-navy shrink-0">
                    <Info className="w-4 h-4" />
                  </div>
                  <p className="text-xs text-navy/60 leading-relaxed">
                    Your wallet balance is protected by 256-bit encryption and multi-factor authentication.
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-navy shrink-0">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <p className="text-xs text-navy/60 leading-relaxed">
                    Refunds to wallet are instant and can be used for any future bookings on GreyAtlas.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-navy rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-xl font-serif font-bold mb-4">Refer & Earn</h4>
                <p className="text-white/60 text-sm mb-6">Invite your friends to GreyAtlas and get ₹1,000 in your wallet for each referral.</p>
                <button className="w-full bg-white text-navy py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform">
                  Invite Friends
                </button>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
