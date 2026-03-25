import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Phone, 
  CreditCard, ShieldCheck, 
  ChevronRight, ArrowLeft, 
  CheckCircle2, Info, Tag,
  Wallet, Landmark, Smartphone,
  Plane, Hotel, Briefcase
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { cn } from '../types';

export const BookingFlowPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingType, item } = location.state || { bookingType: 'flight', item: null };
  
  const [step, setStep] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const [useWallet, setUseWallet] = React.useState(false);
  const [selectedMethod, setSelectedMethod] = React.useState<'card' | 'upi' | 'net' | 'wallet'>('card');
  const { addBooking, addPayment, user, deductFromWallet } = useAppContext();

  // Default values if item is null (shouldn't happen if navigated correctly)
  const itemName = item?.name || (bookingType === 'flight' ? 'Vistara UK-944' : 'Luxury Stay');
  const itemLocation = item?.location || item?.destination || (bookingType === 'flight' ? 'Mumbai → Delhi' : 'Paradise');
  const itemPrice = item?.price || item?.pricePerNight || 5400;
  const taxes = Math.round(itemPrice * 0.12);
  const totalAmount = itemPrice + taxes;

  const walletBalance = user?.walletBalance || 0;
  const walletDeduction = useWallet ? Math.min(walletBalance, totalAmount) : 0;
  const remainingToPay = totalAmount - walletDeduction;

  const handlePayment = () => {
    setLoading(true);
    setTimeout(() => {
      const bookingId = Math.random().toString(36).substr(2, 9).toUpperCase();
      
      if (useWallet && walletDeduction > 0) {
        deductFromWallet(walletDeduction);
      }

      addBooking({
        id: bookingId,
        userId: user?.id || 'u1',
        type: bookingType.charAt(0).toUpperCase() + bookingType.slice(1),
        item: { 
          name: itemName, 
          location: itemLocation,
          fromCode: item?.fromCode,
          toCode: item?.toCode,
          departure: item?.departure,
          arrival: item?.arrival,
          airline: item?.airline,
          flightNumber: item?.flightNumber,
          rating: item?.rating,
          city: item?.city
        },
        passengers: [{ name: 'John Doe' }],
        totalAmount: totalAmount,
        status: 'Confirmed',
        date: new Date().toLocaleDateString()
      });

      const methodMap = {
        card: 'Credit Card',
        upi: 'UPI',
        net: 'Net Banking',
        wallet: 'Other Wallet'
      };
      const paymentMethod = remainingToPay === 0 ? 'Wallet' : (useWallet ? `Wallet + ${methodMap[selectedMethod]}` : methodMap[selectedMethod]);

      addPayment({
        id: 'PAY-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
        bookingId: bookingId,
        amount: totalAmount,
        method: paymentMethod,
        status: 'Success',
        date: new Date().toLocaleDateString()
      });
      setLoading(false);
      navigate(`/confirmation/${bookingId}`);
    }, 2000);
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Progress Stepper */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[
            { id: 1, label: 'Details' },
            { id: 2, label: 'Review' },
            { id: 3, label: 'Payment' },
          ].map((s, i) => (
            <React.Fragment key={s.id}>
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all",
                  step === s.id ? "bg-navy text-white shadow-lg scale-110" : 
                  step > s.id ? "bg-green-500 text-white" : "bg-white text-navy/40 border border-slate-200"
                )}>
                  {step > s.id ? <CheckCircle2 className="w-6 h-6" /> : s.id}
                </div>
                <span className={cn(
                  "text-xs font-bold uppercase tracking-widest hidden sm:inline",
                  step === s.id ? "text-navy" : "text-navy/40"
                )}>
                  {s.label}
                </span>
              </div>
              {i < 2 && <div className="w-12 h-[2px] bg-slate-200" />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="bg-white rounded-[40px] p-10 shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-serif font-bold text-navy mb-8">Traveller Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                          <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">Age</label>
                        <input type="number" placeholder="28" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-4 text-sm focus:outline-none focus:border-navy" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                          <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">Phone</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                          <input type="tel" placeholder="+91 98765 43210" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-[40px] p-10 shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-serif font-bold text-navy mb-8">Add-ons</h2>
                    <div className="space-y-4">
                      <label className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-200 cursor-pointer hover:border-navy transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-navy/10 rounded-2xl flex items-center justify-center text-navy">
                            <ShieldCheck className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="font-bold text-navy">Travel Insurance</h4>
                            <p className="text-xs text-navy/60">Comprehensive coverage for your trip.</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-bold text-navy">₹899</span>
                          <input type="checkbox" className="w-6 h-6 rounded-lg text-navy focus:ring-navy" />
                        </div>
                      </label>
                    </div>
                  </div>

                  <button 
                    onClick={() => setStep(2)}
                    className="w-full navy-gradient py-5 rounded-3xl text-white font-bold shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                  >
                    Continue to Review <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="bg-white rounded-[40px] p-10 shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-serif font-bold text-navy mb-8">Review Summary</h2>
                    <div className="space-y-6">
                      <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-3xl">
                        <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center text-white">
                          {bookingType === 'flight' && <Plane className="w-8 h-8" />}
                          {bookingType === 'hotel' && <Hotel className="w-8 h-8" />}
                          {bookingType === 'package' && <Briefcase className="w-8 h-8" />}
                        </div>
                        <div>
                          <h4 className="font-bold text-navy">{itemName}</h4>
                          <p className="text-sm text-navy/60">{itemLocation}</p>
                          <p className="text-xs font-bold text-navy/40 uppercase mt-1">Scheduled for 10 Apr 2026</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-8 px-4">
                        <div>
                          <span className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Traveller</span>
                          <p className="text-sm font-bold text-navy">John Doe (Adult)</p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-navy/40 uppercase tracking-widest block mb-1">Contact</span>
                          <p className="text-sm font-bold text-navy">john@example.com</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={() => setStep(1)}
                      className="flex-1 bg-white border border-slate-200 py-5 rounded-3xl text-navy font-bold flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-5 h-5" /> Back
                    </button>
                    <button 
                      onClick={() => setStep(3)}
                      className="flex-[2] navy-gradient py-5 rounded-3xl text-white font-bold shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                    >
                      Proceed to Payment <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="bg-white rounded-[40px] p-10 shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-serif font-bold text-navy mb-8">Payment Method</h2>
                    
                    {walletBalance > 0 && (
                      <div className="mb-8 p-6 bg-navy/5 rounded-3xl border border-navy/10 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-navy rounded-2xl flex items-center justify-center text-white">
                            <Wallet className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="font-bold text-navy">GreyAtlas Wallet</h4>
                            <p className="text-xs text-navy/60">Available Balance: ₹{walletBalance.toLocaleString()}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => setUseWallet(!useWallet)}
                          className={cn(
                            "px-6 py-2 rounded-xl text-xs font-bold transition-all",
                            useWallet ? "bg-navy text-white" : "bg-white text-navy border border-navy/20"
                          )}
                        >
                          {useWallet ? 'Applied' : 'Use Wallet'}
                        </button>
                      </div>
                    )}

                    {remainingToPay > 0 ? (
                      <>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                          {[
                            { id: 'card', icon: CreditCard, label: 'Card' },
                            { id: 'upi', icon: Smartphone, label: 'UPI' },
                            { id: 'net', icon: Landmark, label: 'Net Banking' },
                            { id: 'wallet', icon: Wallet, label: 'Other Wallets' },
                          ].map(method => (
                            <button 
                              key={method.id} 
                              onClick={() => setSelectedMethod(method.id as any)}
                              className={cn(
                                "flex flex-col items-center gap-3 p-6 rounded-3xl border transition-all",
                                selectedMethod === method.id ? "border-navy bg-navy/5" : "border-slate-100 hover:border-navy hover:bg-navy/5"
                              )}
                            >
                              <method.icon className={cn("w-6 h-6", selectedMethod === method.id ? "text-navy" : "text-navy/40")} />
                              <span className="text-xs font-bold text-navy uppercase tracking-widest">{method.label}</span>
                            </button>
                          ))}
                        </div>

                        <div className="space-y-6">
                          {selectedMethod === 'card' && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                              <div className="space-y-2">
                                <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">Card Number</label>
                                <div className="relative">
                                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                                  <input type="text" placeholder="4532 •••• •••• 9012" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy" />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                  <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">Expiry Date</label>
                                  <input type="text" placeholder="MM / YY" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-4 text-sm focus:outline-none focus:border-navy" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">CVV</label>
                                  <input type="password" placeholder="•••" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-4 text-sm focus:outline-none focus:border-navy" />
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {selectedMethod === 'upi' && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                              <div className="space-y-2">
                                <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">UPI ID (VPA)</label>
                                <div className="relative">
                                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                                  <input type="text" placeholder="username@bank" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy" />
                                </div>
                                <p className="text-[10px] text-navy/40 ml-1 italic">Example: greyatlas@okaxis, 9876543210@upi</p>
                              </div>
                            </motion.div>
                          )}

                          {selectedMethod === 'net' && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                              <div className="space-y-2">
                                <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">Select Bank</label>
                                <div className="relative">
                                  <Landmark className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                                  <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy appearance-none">
                                    <option value="">Choose your bank</option>
                                    <option value="hdfc">HDFC Bank</option>
                                    <option value="icici">ICICI Bank</option>
                                    <option value="sbi">State Bank of India</option>
                                    <option value="axis">Axis Bank</option>
                                    <option value="kotak">Kotak Mahindra Bank</option>
                                  </select>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {selectedMethod === 'wallet' && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                              <div className="space-y-2">
                                <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest ml-1">Select Wallet</label>
                                <div className="grid grid-cols-2 gap-4">
                                  {['Paytm', 'PhonePe', 'Amazon Pay', 'MobiKwik'].map(w => (
                                    <button key={w} className="p-4 rounded-xl border border-slate-100 hover:border-navy text-xs font-bold text-navy transition-all">
                                      {w}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </>
                    ) : (
                      <div className="py-12 text-center">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                          <CheckCircle2 className="w-10 h-10 text-green-600" />
                        </div>
                        <h3 className="text-xl font-serif font-bold text-navy mb-2">Full Wallet Payment</h3>
                        <p className="text-navy/60 text-sm">Your wallet balance covers the entire amount. No additional payment needed.</p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={() => setStep(2)}
                      className="flex-1 bg-white border border-slate-200 py-5 rounded-3xl text-navy font-bold flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-5 h-5" /> Back
                    </button>
                    <button 
                      onClick={handlePayment}
                      disabled={loading}
                      className="flex-[2] navy-gradient py-5 rounded-3xl text-white font-bold shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>{remainingToPay > 0 ? `Pay ₹${remainingToPay.toLocaleString()}` : 'Confirm Booking'} <ChevronRight className="w-5 h-5" /></>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-1">
            <div className="bg-navy rounded-[40px] p-8 text-white sticky top-24 shadow-2xl">
              <h3 className="text-xl font-serif font-bold mb-8">Fare Summary</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Base Fare</span>
                  <span className="font-bold">₹{itemPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Taxes & Fees</span>
                  <span className="font-bold">₹{taxes.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Add-ons</span>
                  <span className="font-bold">₹0</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-lg font-serif">Total Amount</span>
                  <span className="text-2xl font-bold text-white">₹{totalAmount.toLocaleString()}</span>
                </div>
                {useWallet && walletDeduction > 0 && (
                  <div className="pt-2 flex justify-between items-center text-green-400">
                    <span className="text-xs font-bold uppercase">Wallet Applied</span>
                    <span className="text-sm font-bold">-₹{walletDeduction.toLocaleString()}</span>
                  </div>
                )}
                {useWallet && walletDeduction > 0 && (
                  <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                    <span className="text-sm font-bold uppercase text-white/60">Final Payable</span>
                    <span className="text-xl font-bold text-white">₹{remainingToPay.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="bg-white/5 rounded-2xl p-4 border border-white/10 mb-8">
                <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase mb-3">
                  <Tag className="w-4 h-4" /> Apply Coupon
                </div>
                <div className="flex gap-2">
                  <input type="text" placeholder="GREY10" className="bg-white/10 border border-white/10 rounded-lg px-3 py-2 text-xs flex-1 focus:outline-none focus:border-white/40" />
                  <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-[10px] font-bold transition-colors">Apply</button>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-green-400" /> 100% Secure Payment
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
