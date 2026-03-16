import React from 'react';
import { CATEGORIES } from '../data/mockData';
import { cn } from '../utils/cn';

const CategoryFilter = ({ selected, onSelect }) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={cn(
            "px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border",
            selected === category 
              ? "bg-white text-black border-white shadow-lg shadow-white/10" 
              : "bg-gray-800/50 text-gray-400 border-gray-700/50 hover:bg-gray-700/50 hover:text-white"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
