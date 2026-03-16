import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Compass, 
  PlaySquare, 
  Clock, 
  ThumbsUp, 
  History, 
  Layers, 
  Radio, 
  Settings, 
  HelpCircle 
} from 'lucide-react';
import { cn } from '../utils/cn';

const SidebarItem = ({ icon: Icon, label, to, isOpen }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => cn(
        "flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group relative",
        isActive 
          ? "bg-rose-500/10 text-rose-500 shadow-[inset_0_0_20px_-10px_rgba(244,63,94,0.3)]" 
          : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
      )}
    >
      <Icon size={22} className={cn("shrink-0 transition-transform group-hover:scale-110")} />
      {isOpen && (
        <span className="text-sm font-medium whitespace-nowrap overflow-hidden transition-all duration-300">
          {label}
        </span>
      )}
      {/* Tooltip for collapsed mode */}
      {!isOpen && (
        <div className="absolute left-full ml-6 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
          {label}
        </div>
      )}
    </NavLink>
  );
};

const Sidebar = ({ isOpen }) => {
  return (
    <aside 
      className={cn(
        "fixed left-0 top-16 bottom-0 z-40 bg-[#0f172a] border-r border-gray-800/50 overflow-y-auto overflow-x-hidden transition-all duration-300 ease-in-out scrollbar-hide",
        isOpen ? "w-64" : "w-20"
      )}
    >
      <div className="flex flex-col gap-2 p-3">
        <SidebarItem icon={Home} label="Home" to="/" isOpen={isOpen} />
        <SidebarItem icon={Compass} label="Explore" to="/explore" isOpen={isOpen} />
        <SidebarItem icon={Radio} label="Live" to="/live" isOpen={isOpen} />
        
        <div className="my-4 h-px bg-gray-800/50 mx-2" />
        
        <SidebarItem icon={Layers} label="Playlists" to="/playlists" isOpen={isOpen} />
        <SidebarItem icon={Clock} label="Watch List" to="/watchlist" isOpen={isOpen} />
        <SidebarItem icon={History} label="History" to="/history" isOpen={isOpen} />
        <SidebarItem icon={ThumbsUp} label="Liked Videos" to="/liked" isOpen={isOpen} />
        
        <div className="my-4 h-px bg-gray-800/50 mx-2" />
        
        <SidebarItem icon={Settings} label="Settings" to="/settings" isOpen={isOpen} />
        <SidebarItem icon={HelpCircle} label="Help" to="/help" isOpen={isOpen} />
      </div>

      {isOpen && (
        <div className="mt-8 px-6">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Subscriptions
          </h3>
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500" />
                <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
                   Creator {i}
                </span>
                <div className="ml-auto w-1.5 h-1.5 bg-rose-500 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
