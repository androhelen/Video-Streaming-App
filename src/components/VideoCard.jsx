import React from 'react';
import { Link } from 'react-router-dom';
import { Play, MoreVertical, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const VideoCard = ({ video }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-3 group"
    >
      <Link to={`/video/${video.id}`} className="relative aspect-video rounded-2xl overflow-hidden bg-gray-900 shadow-xl transition-all">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center shadow-lg shadow-rose-500/40 transform scale-75 group-hover:scale-100 transition-transform">
            <Play size={20} className="text-white fill-white ml-1" />
          </div>
        </div>
        <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] font-bold border border-white/10">
          {video.category}
        </div>
      </Link>

      <div className="flex gap-3 px-1">
        <div className="shrink-0 pt-1">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-rose-500 flex items-center justify-center font-bold text-xs">
             {video.category?.[0]}
          </div>
        </div>
        
        <div className="flex flex-col flex-1 min-w-0">
          <h3 className="text-sm font-bold line-clamp-2 leading-snug group-hover:text-rose-400 transition-colors">
            {video.title}
          </h3>
          
          <div className="mt-1 flex flex-col gap-0.5">
            <div className="flex items-center gap-1 text-xs text-gray-500 font-medium">
              <span>{video.views} views</span>
              <span className="w-0.5 h-0.5 bg-gray-600 rounded-full" />
              <span>{new Date(video.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-1">
            {(Array.isArray(video.tag) ? video.tag : (typeof video.tag === 'string' ? video.tag.split(',') : [])).slice(0, 2).map((tag, idx) => (
              <span key={idx} className="text-[9px] px-2 py-0.5 bg-gray-800 rounded-full text-gray-500 border border-gray-700/30 font-bold uppercase tracking-tighter">
                #{tag.trim && typeof tag === 'string' ? tag.trim() : tag}
              </span>
            ))}
          </div>
        </div>

        <button className="h-fit p-1 text-gray-600 hover:text-white transition-colors">
          <MoreVertical size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export default VideoCard;
