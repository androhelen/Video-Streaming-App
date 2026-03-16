import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { SheetyService } from '../utils/sheetyService';
import { Play, ListMusic, Plus, Clock, MoreVertical, Trash2, Pencil } from 'lucide-react';
import toast from 'react-hot-toast';

const Playlists = () => {
  const { playlists, createPlaylist, deletePlaylist, updatePlaylist, fetchPlaylists, user } = useAppContext();
  const [allVideos, setAllVideos] = useState([]);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);

  useEffect(() => {
    const load = async () => {
      const v = await SheetyService.getVideos();
      setAllVideos(v);
    };
    load();
  }, []);

  const handleRename = async (e, p) => {
    e.stopPropagation();
    const newTitle = prompt("Enter new title:", p.title);
    if (newTitle && newTitle !== p.title) {
      await updatePlaylist(p.id, { title: newTitle });
    }
    setActiveMenuId(null);
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (window.confirm("Delete this playlist?")) {
      await deletePlaylist(id);
      if (selectedPlaylistId === id) setSelectedPlaylistId(null);
    }
    setActiveMenuId(null);
  };

  const selectedPlaylist = playlists.find(p => p.id === selectedPlaylistId);

  if (selectedPlaylist) {
    const videoIds = selectedPlaylist.videos ? selectedPlaylist.videos.split(',').filter(id => id) : [];
    const playlistVideos = allVideos.filter(v => videoIds.includes(String(v.id)));

    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSelectedPlaylistId(null)}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors text-gray-400 hover:text-white"
          >
            <Play className="rotate-180" size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tight">{selectedPlaylist.title}</h1>
            <p className="text-gray-400 text-sm font-medium">{videoIds.length} videos in this collection</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {playlistVideos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>

        {playlistVideos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500 border-2 border-dashed border-gray-800 rounded-3xl">
            <ListMusic size={60} strokeWidth={1} />
            <p className="mt-4 font-bold">This playlist is empty</p>
            <p className="text-sm">Add videos from the video details page</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black mb-2">My Collections</h1>
          <p className="text-gray-400 text-sm">Organize your favorite videos into custom playlists.</p>
        </div>
        <button 
          onClick={() => {
            const title = prompt("Enter playlist title:");
            if (title) createPlaylist(title);
          }}
          className="flex items-center gap-2 px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-rose-500/20"
        >
          <Plus size={20} />
          New Playlist
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {playlists.map((playlist) => {
          const videoIds = playlist.videos ? playlist.videos.split(',').filter(id => id) : [];
          const firstVideo = allVideos.find(v => String(v.id) === videoIds[0]);
          
          return (
            <div 
              key={playlist.id} 
              onClick={() => setSelectedPlaylistId(playlist.id)}
              className="group space-y-4 cursor-pointer"
            >
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-gray-800 shadow-2xl">
                {firstVideo ? (
                  <img 
                    src={firstVideo.thumbnail} 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                    alt={playlist.title}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-800">
                    <ListMusic size={60} className="text-gray-700" />
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                    <Play size={24} className="text-white fill-white ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-5 right-5 px-3 py-1 bg-black/80 rounded-lg text-xs font-bold border border-white/10">
                  {videoIds.length} videos
                </div>
              </div>

              <div className="flex items-center justify-between px-2">
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-lg group-hover:text-rose-400 transition-colors uppercase tracking-tight truncate">
                    {playlist.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-widest">
                    <Clock size={12} />
                    <span>Updated {new Date(playlist.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="relative shrink-0 ml-4">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMenuId(activeMenuId === playlist.id ? null : playlist.id);
                    }}
                    className="p-2 text-gray-500 hover:text-white transition-colors"
                  >
                    <MoreVertical size={20} />
                  </button>
                  
                  {activeMenuId === playlist.id && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl">
                      <button 
                        onClick={(e) => handleRename(e, playlist)}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold hover:bg-white/5 transition-colors text-gray-300"
                      >
                        <Pencil size={16} />
                        Rename
                      </button>
                      <button 
                        onClick={(e) => handleDelete(e, playlist.id)}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold hover:bg-rose-500/10 transition-colors text-rose-500"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {playlists.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 space-y-4">
          <ListMusic size={80} strokeWidth={1} />
          <p className="text-lg font-medium">No playlists found. Create your first one!</p>
        </div>
      )}
    </div>
  );
};

export default Playlists;
