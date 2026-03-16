import React from 'react';
import { Menu, Search, Video, Bell, User, Flame, LogOut, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-[#0f172a]/80 backdrop-blur-md border-b border-gray-800/50">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 transition-colors rounded-full hover:bg-gray-800 text-gray-400 hover:text-white"
        >
          <Menu size={24} />
        </button>
        
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-rose-500 p-1.5 rounded-lg group-hover:bg-rose-600 transition-colors">
            <Flame className="text-white fill-white" size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            StreamVibe
          </span>
        </Link>
      </div>

      <div className="flex-1 max-w-2xl px-6">
        <div className="relative group">
          <input
            type="text"
            placeholder="Search videos, curators..."
            className="w-full bg-[#1e293b] text-white pl-4 pr-12 py-2.5 rounded-xl border border-transparent focus:border-rose-500/50 focus:bg-[#1e293b]/50 transition-all outline-none"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-white transition-colors">
            <Search size={20} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <Link to="/create" title="Add Video" className="p-2.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-all">
              <Plus size={22} />
            </Link>
            <button className="p-2.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-all relative">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 bg-gray-800/50 px-3 py-1.5 rounded-full border border-gray-700">
               <span className="text-sm font-bold text-gray-300">@{user.username}</span>
               <button onClick={logout} className="p-1 hover:text-rose-500 transition-colors" title="Logout">
                 <LogOut size={16} />
               </button>
            </div>
          </>
        ) : (
          <button 
            onClick={() => navigate('/auth')}
            className="p-1 px-4 flex items-center gap-2 border border-gray-700 hover:border-gray-500 rounded-full transition-all"
          >
            <User size={18} className="text-gray-400" />
            <span className="text-sm font-bold">Sign In</span>
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
