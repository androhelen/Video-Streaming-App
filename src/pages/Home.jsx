import React, { useState, useEffect } from 'react';
import VideoCard from '../components/VideoCard';
import CategoryFilter from '../components/CategoryFilter';
import { SheetyService } from '../utils/sheetyService';
import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const data = await SheetyService.getVideos();
      setVideos(data || []);
    } catch (err) {
      console.error("Failed to fetch videos", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredVideos = selectedCategory === "All" 
    ? videos 
    : videos.filter(v => v.category === selectedCategory);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          alt="Banner"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent" />
        <div className="absolute bottom-10 left-10 max-w-lg">
          <div className="flex items-center gap-2 mb-3">
             <div className="px-3 py-1 bg-rose-500 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
               <Sparkles size={12} className="fill-white" />
               Premium
             </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-none">
            Stream the <span className="text-rose-500">Future</span>
          </h1>
          <p className="text-gray-300 text-sm md:text-base font-medium line-clamp-2">
            AI-curated content, curated by you. Powered by Gemini.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            Discovery
            <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
          </h2>
          <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500 gap-4">
            <Loader2 className="animate-spin" size={40} />
            <p className="font-bold text-sm uppercase tracking-widest">Fetching content...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}

        {!loading && filteredVideos.length === 0 && (
          <div className="text-center py-20 text-gray-500">
             <p className="text-lg font-bold">No videos found in this category.</p>
             <p className="text-sm">Be the first to add one!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
