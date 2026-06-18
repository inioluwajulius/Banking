import React from 'react';
import { CreditCard, Activity, ArrowUpRight, ArrowDownRight, Wallet, Bell, Search, Menu, User, Settings } from 'lucide-react';
import { getLoggedInUser } from '@/lib/actions/user.actions';
import { redirect } from 'next/navigation';

export default async function Home() {
  const loggedIn = await getLoggedInUser();

  if(!loggedIn) redirect('/sign-in');

  return (
    <div className="flex min-h-screen bg-background text-white overflow-hidden font-sans">
      
      {/* Sidebar - Glassmorphism */}
      <aside className="w-[280px] hidden lg:flex flex-col justify-between border-r border-white/10 glassmorphism p-6 h-screen sticky top-0 relative z-20">
        <div className="absolute inset-0 bg-gradient-mesh opacity-30 pointer-events-none" />
        <div className="relative z-10 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-bank-gradient flex items-center justify-center shadow-chart">
              <Wallet className="text-white" size={24} />
            </div>
            <h1 className="text-24 font-bold tracking-tight">Horizon</h1>
          </div>
          
          <nav className="space-y-2 mt-12">
            {[
              { icon: Activity, label: 'Dashboard', active: true },
              { icon: CreditCard, label: 'Cards', active: false },
              { icon: ArrowUpRight, label: 'Transactions', active: false },
              { icon: Settings, label: 'Settings', active: false },
            ].map((item, idx) => (
              <button 
                key={idx}
                className={`flex items-center gap-4 w-full px-4 py-3 rounded-xl transition-all duration-300 ${
                  item.active 
                    ? 'bg-primary/20 border border-primary/30 text-primary shadow-[0_0_20px_-5px_rgba(0,240,255,0.3)]' 
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon size={20} />
                <span className="font-semibold text-16">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="relative z-10 flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 mt-auto">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-secondary to-primary p-[2px]">
            <div className="w-full h-full rounded-full bg-surfaceLight flex items-center justify-center">
              <User size={18} />
            </div>
          </div>
          <div className="flex-1">
            <p className="text-14 font-bold">{loggedIn?.first_name || 'User'} {loggedIn?.last_name || ''}</p>
            <p className="text-12 text-gray-500">Premium Member</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative h-screen overflow-y-auto custom-scrollbar">
        {/* Dynamic Background Effects */}
        <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
        <div className="fixed bottom-[-20%] left-[20%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '1s' }} />

        {/* Header */}
        <header className="flex items-center justify-between p-6 lg:px-10 py-6 glassmorphism border-b border-white/5 sticky top-0 z-10">
          <div>
            <h2 className="text-26 font-bold">Welcome back, {loggedIn?.first_name || 'Inioluwa'}</h2>
            <p className="text-gray-500 text-14">Access & manage your account and transactions efficiently.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-2">
              <Search className="text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none outline-none text-14 ml-2 text-white placeholder-gray-500 w-48"
              />
            </div>
            <button className="relative w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full animate-pulse shadow-[0_0_10px_#FF0055]" />
            </button>
            <button className="lg:hidden w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <Menu size={18} />
            </button>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="p-6 lg:p-10 grid grid-cols-1 xl:grid-cols-3 gap-8 relative z-10">
          
          {/* Left Column (Main Stats) */}
          <div className="xl:col-span-2 flex flex-col gap-8">
            
            {/* Total Balance Card */}
            <div className="glassmorphism rounded-3xl p-8 border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-bank-gradient opacity-20 rounded-full blur-[80px] group-hover:opacity-40 transition-opacity duration-700" />
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                <div>
                  <p className="text-14 font-medium text-gray-400 mb-1">Total Current Balance</p>
                  <h3 className="text-36 md:text-[48px] font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    $14,528.00
                  </h3>
                </div>
                
                <div className="flex gap-4 w-full md:w-auto">
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-bank-gradient px-6 py-3 rounded-xl font-semibold shadow-profile hover:scale-105 transition-transform">
                    <ArrowUpRight size={18} /> Send
                  </button>
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white/10 border border-white/10 px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors">
                    <ArrowDownRight size={18} /> Request
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="glassmorphism rounded-3xl border border-white/10 overflow-hidden">
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="text-20 font-bold">Recent Transactions</h3>
                <button className="text-14 text-primary hover:text-primary-dark transition-colors">View All</button>
              </div>
              <div className="p-2">
                {[
                  { name: 'Apple Store', date: 'Today, 2:30 PM', amount: '-$1,299.00', type: 'debit', icon: '🍎' },
                  { name: 'Upwork Escrow', date: 'Yesterday, 10:00 AM', amount: '+$3,400.00', type: 'credit', icon: '💼' },
                  { name: 'Spotify Premium', date: 'May 14, 9:00 AM', amount: '-$12.99', type: 'debit', icon: '🎵' },
                  { name: 'Starbucks', date: 'May 12, 8:45 AM', amount: '-$5.40', type: 'debit', icon: '☕' },
                ].map((tx, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-xl transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-20">
                        {tx.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-16">{tx.name}</p>
                        <p className="text-12 text-gray-500">{tx.date}</p>
                      </div>
                    </div>
                    <p className={`font-bold ${tx.type === 'credit' ? 'text-success-600' : 'text-white'}`}>
                      {tx.amount}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Cards & Analytics) */}
          <div className="flex flex-col gap-8">
            
            {/* My Cards */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center px-1">
                <h3 className="text-20 font-bold">My Cards</h3>
                <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                  <span className="text-18 leading-none -mt-1">+</span>
                </button>
              </div>
              
              {/* Premium Credit Card */}
              <div className="bank-card p-6 flex flex-col justify-between animate-float">
                <div className="flex justify-between items-start">
                  <h4 className="text-16 font-semibold tracking-wider text-white/90">HORIZON BLACK</h4>
                  <div className="flex">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md -mr-4 z-10" />
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md" />
                  </div>
                </div>
                <div>
                  <p className="text-14 text-white/70 mb-1">Inioluwa Julius</p>
                  <p className="text-18 font-mono tracking-widest">•••• •••• •••• 1234</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-12 text-white/60">Exp: 12/28</span>
                    <span className="text-12 text-white/60">CVC: •••</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Transfer */}
            <div className="glassmorphism rounded-3xl p-6 border border-white/10">
              <h3 className="text-18 font-bold mb-4">Quick Transfer</h3>
              <div className="flex gap-4 mb-6 overflow-x-auto custom-scrollbar pb-2">
                {['👨‍💻', '👩‍🎨', '👨‍💼', '👩‍🔬'].map((emoji, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 cursor-pointer group">
                    <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-24 group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all">
                      {emoji}
                    </div>
                    <span className="text-12 text-gray-400 group-hover:text-white">User {idx+1}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="$ 0.00" 
                  className="flex-1 bg-surfaceLight border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors text-16 font-mono"
                />
                <button className="bg-primary text-black font-bold px-6 py-3 rounded-xl hover:bg-primary-dark transition-colors shadow-chart hover:shadow-[0_0_20px_#00F0FF]">
                  Send
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}