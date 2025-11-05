import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, ShoppingBag, Bell, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="glass-card mx-4 mt-4 mb-8 p-4">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/calendar" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold gradient-text hidden sm:block">
            SlotSwapper
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/calendar"
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              isActive('/calendar')
                ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-500/50'
                : 'hover:bg-white/10 text-gray-300'
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="hidden sm:inline">Calendar</span>
          </Link>

          <Link
            to="/marketplace"
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              isActive('/marketplace')
                ? 'bg-purple-500/30 text-purple-300 border border-purple-500/50'
                : 'hover:bg-white/10 text-gray-300'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Marketplace</span>
          </Link>

          <Link
            to="/swaps"
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              isActive('/swaps')
                ? 'bg-pink-500/30 text-pink-300 border border-pink-500/50'
                : 'hover:bg-white/10 text-gray-300'
            }`}
          >
            <Bell className="w-5 h-5" />
            <span className="hidden sm:inline">Requests</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block text-right">
            <p className="font-medium">{user?.name}</p>
            <p className="text-sm text-gray-400">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 flex items-center gap-2 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;