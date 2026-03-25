import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, ArrowRight, Globe, ShieldCheck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const LoginPage = () => {
  const { setUser } = useAppContext();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;
    const name = email.split('@')[0]; // Use part of email as name if not provided
    
    setUser({
      id: 'u1',
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email: email,
      points: 1250
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img 
          src="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=1920&q=80" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Luxury Travel"
        />
        <div className="absolute inset-0 bg-navy/40 backdrop-blur-[2px]" />
        <div className="absolute bottom-20 left-20 right-20 text-white">
          <h2 className="text-5xl font-serif font-bold mb-6 leading-tight">
            The world is waiting <br /> for <span className="italic">you.</span>
          </h2>
          <p className="text-lg font-light opacity-80 max-w-md">
            Join GreyAtlas to unlock exclusive member rates and personalized travel experiences.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="max-w-md w-full">
          <div className="text-center mb-12">
            <Link to="/" className="inline-flex items-center gap-2 mb-8">
              <div className="w-10 h-10 navy-gradient rounded-xl flex items-center justify-center shadow-lg">
                <Globe className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold text-navy tracking-tight">
                GreyAtlas
              </span>
            </Link>
            <h1 className="text-3xl font-serif font-bold text-navy mb-2">Welcome Back</h1>
            <p className="text-navy/60">Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-navy/40 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy focus:ring-4 focus:ring-navy/5 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-xs font-bold text-navy/40 uppercase tracking-widest">Password</label>
                <a href="#" className="text-xs font-bold text-navy hover:underline">Forgot Password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy focus:ring-4 focus:ring-navy/5 transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full navy-gradient py-4 rounded-2xl text-white font-bold shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              Sign In <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-navy/60">
              Don't have an account? <Link to="/signup" className="text-navy font-bold hover:underline">Create Account</Link>
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-center gap-2 text-[10px] font-bold text-navy/30 uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" /> Secure Luxury Portal
          </div>
        </div>
      </div>
    </div>
  );
};

export const SignupPage = () => {
  const { setUser } = useAppContext();
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;

    setUser({
      id: 'u1',
      name: name,
      email: email,
      points: 0
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Luxury Travel"
        />
        <div className="absolute inset-0 bg-navy/40 backdrop-blur-[2px]" />
        <div className="absolute bottom-20 left-20 right-20 text-white">
          <h2 className="text-5xl font-serif font-bold mb-6 leading-tight">
            Start your <br /> <span className="italic">luxury journey.</span>
          </h2>
          <p className="text-lg font-light opacity-80 max-w-md">
            Create an account to access member-only benefits, loyalty points, and personalized itineraries.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white overflow-y-auto">
        <div className="max-w-md w-full py-12">
          <div className="text-center mb-12">
            <Link to="/" className="inline-flex items-center gap-2 mb-8">
              <div className="w-10 h-10 navy-gradient rounded-xl flex items-center justify-center shadow-lg">
                <Globe className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold text-navy tracking-tight">
                GreyAtlas
              </span>
            </Link>
            <h1 className="text-3xl font-serif font-bold text-navy mb-2">Create Account</h1>
            <p className="text-navy/60">Join the world's most exclusive travel club.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold text-navy/40 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy focus:ring-4 focus:ring-navy/5 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-navy/40 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy focus:ring-4 focus:ring-navy/5 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-navy/40 uppercase tracking-widest ml-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                <input 
                  type="tel" 
                  required
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy focus:ring-4 focus:ring-navy/5 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-navy/40 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30 w-5 h-5" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-navy focus:ring-4 focus:ring-navy/5 transition-all"
                />
              </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                className="w-full navy-gradient py-4 rounded-2xl text-white font-bold shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                Join GreyAtlas <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-navy/60">
              Already have an account? <Link to="/login" className="text-navy font-bold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
