import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { SheetyService } from '../utils/sheetyService';
import VideoCard from '../components/VideoCard';
import { Clock, Loader2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Watchlist = () => {
  const { user, removeFromWatchLater } = useAppContext();
  const [watchlistItems, setWatchlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchWatchLater();
  }, [user]);

  const fetchWatchLater = async () => {
    setLoading(true);
    try {
      const [entries, allVideos] = await Promise.all([
        SheetyService.getWatchLater(user.id),
        SheetyService.getVideos()
      ]);
      
      const detailedItems = entries.map(entry => {
        const video = allVideos.find(v => v.id == entry.videoId);
        return { ...entry, video };
      }).filter(item => item.video);

      setWatchlistItems(detailedItems);
    } catch (err) {
      toast.error("Failed to load watchlist");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeFromWatchLater(id);
      setWatchlistItems(watchlistItems.filter(item => item.id !== id));
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  if (!user) return <div className="p-20 text-center font-bold text-xl uppercase tracking-widest text-gray-500">Please login to view your watchlist</div>;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between border-b border-gray-800 pb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-rose-500/10 rounded-3xl flex items-center justify-center text-rose-500 shadow-xl shadow-rose-500/5">
            <Clock size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black">Watch Later</h1>
            <p className="text-gray-400 text-sm font-medium">{watchlistItems.length} videos saved for later.</p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-gray-500">
          <Loader2 className="animate-spin" size={40} />
          <p className="text-xs font-bold uppercase tracking-widest">Loading entries...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {watchlistItems.map((item) => (
            <div key={item.id} className="relative group/item">
              <VideoCard video={item.video} />
              <button 
                onClick={() => handleRemove(item.id)}
                className="absolute top-2 right-2 p-2 bg-black/60 hover:bg-rose-500 text-white rounded-xl backdrop-blur-md opacity-0 group-hover/item:opacity-100 transition-all z-10 border border-white/10"
                title="Remove from watchlist"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {!loading && watchlistItems.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 gap-4 border-2 border-dashed border-gray-800 rounded-3xl">
          <Clock size={60} strokeWidth={1} />
          <div className="text-center">
            <p className="text-lg font-bold">Your watchlist is empty.</p>
            <p className="text-sm">Start saving videos to watch them later!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Watchlist;
