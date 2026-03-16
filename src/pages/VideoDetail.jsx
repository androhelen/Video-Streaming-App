import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import YouTube from 'react-youtube';
import { SheetyService } from '../utils/sheetyService';
import { useAppContext } from '../context/AppContext';
import { 
  ThumbsUp, ThumbsDown, Share2, Download, 
  MoreHorizontal, User, CheckCircle, Send, Loader2,
  Trash2, Pencil, X, Save, MoreVertical, Plus, Clock
} from 'lucide-react';
import toast from 'react-hot-toast';
import VideoCard from '../components/VideoCard';
import { cn } from '../utils/cn';

const VideoDetail = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [suggested, setSuggested] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [editValue, setEditValue] = useState("");
  const { user, addToWatchLater, playlists, updatePlaylist } = useAppContext();

  useEffect(() => {
    fetchVideoData();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchVideoData = async () => {
    setLoading(true);
    try {
      const v = await SheetyService.getVideoById(id);
      setVideo(v);
      
      const [allVideos, videoComments, likes, subs] = await Promise.all([
        SheetyService.getVideos(),
        SheetyService.getComments(id),
        user ? SheetyService.getLikes(id) : [],
        user ? SheetyService.getSubscriptions(user.id) : []
      ]);
      
      setSuggested(allVideos.filter(item => item.id != id).slice(0, 6));
      setComments(videoComments || []);
      
      if (user) {
        setIsLiked(likes.some(l => l.userId == user.id));
        setIsSubscribed(subs.some(s => s.channelId == v.channelId));
      }
    } catch (err) {
      toast.error("Failed to load video or engagement data");
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) return toast.error("Please login to like");
    try {
      if (isLiked) {
        // Sheety DELETE is tricky without the specific row ID (which is numeric in Sheety)
        // For MVP, we'll just focus on adding. Toggling off requires knowing the Sheety row ID.
        toast.error("Unlike not implemented in MVP (Sheety limitation)");
        return;
      }
      await SheetyService.toggleLike({ 
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id, 
        videoId: id,
        createdAt: new Date().toISOString()
      });
      setIsLiked(true);
      toast.success("Liked!");
    } catch (err) {
      toast.error("Failed to like");
    }
  };

  const handleSubscribe = async () => {
    if (!user) return toast.error("Please login to subscribe");
    try {
      await SheetyService.toggleSubscription({
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        channelId: video.channelId,
        createdAt: new Date().toISOString()
      });
      setIsSubscribed(true);
      toast.success("Subscribed!");
    } catch (err) {
      toast.error("Failed to subscribe");
    }
  };

  const handlePostComment = async () => {
    if (!user) return toast.error("Log in to comment");
    if (!newComment.trim()) return;

    const comment = {
      id: Math.random().toString(36).substr(2, 9),
      videoId: id,
      userId: user.id,
      username: user.username,
      content: newComment,
      createdAt: new Date().toISOString()
    };

    try {
      const savedComment = await SheetyService.addComment(comment);
      // Use the returned object from Sheety because it contains the real row ID
      setComments([...comments, savedComment || comment]);
      setNewComment("");
      toast.success("Comment posted");
    } catch (err) {
      toast.error("Failed to post comment");
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await SheetyService.deleteComment(commentId);
      setComments(comments.filter(c => c.id !== commentId));
      toast.success("Comment deleted");
    } catch (err) {
      toast.error("Failed to delete comment");
    }
  };

  const handleUpdateComment = async (commentId) => {
    if (!editValue.trim()) return;
    try {
      await SheetyService.updateComment(commentId, { content: editValue });
      setComments(comments.map(c => c.id === commentId ? { ...c, content: editValue } : c));
      setEditingCommentId(null);
      toast.success("Comment updated");
    } catch (err) {
      toast.error("Failed to update comment");
    }
  };

  const handlePlaylistAdd = async (playlist) => {
    const videoIds = playlist.videos ? playlist.videos.split(',') : [];
    if (videoIds.includes(id)) {
      toast.error("Already in playlist");
      return;
    }
    
    const updatedVideos = [...videoIds, id].join(',');
    await updatePlaylist(playlist.id, { videos: updatedVideos });
    setShowPlaylistMenu(false);
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loader2 className="animate-spin text-rose-500" size={48} />
    </div>
  );

  if (!video) return <div className="p-10 text-center">Video not found.</div>;

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-[1600px] mx-auto lg:h-[calc(100vh-100px)] min-h-screen lg:overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 space-y-6 lg:overflow-y-auto scrollbar-hide lg:pr-4 pb-10 custom-scroll-container">
        {/* Player Container */}
        <div className="aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
          <YouTube 
            videoId={video.youtubeVideoId}
            opts={{
              width: '100%',
              height: '100%',
              playerVars: { autoplay: 1 }
            }}
            className="w-full h-full"
            containerClassName="w-full h-full"
          />
        </div>

        {/* Info */}
        <div className="space-y-4">
          <h1 className="text-2xl md:text-3xl font-black">{video.title}</h1>
          
          <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-gray-800/50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-indigo-500 flex items-center justify-center font-bold">
                 {video.category?.[0] || 'V'}
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-bold">
                  {video.category} Content
                  <CheckCircle size={14} className="text-blue-500 fill-blue-500" />
                </div>
                <div className="text-xs text-gray-400">Platform Verified</div>
              </div>
              <button 
                onClick={handleSubscribe}
                className={cn(
                  "ml-4 px-6 py-2 font-bold rounded-full text-sm transition-all",
                  isSubscribed 
                    ? "bg-gray-800 text-gray-400 border border-gray-700" 
                    : "bg-white text-black hover:bg-gray-200"
                )}
              >
                {isSubscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex bg-gray-800/50 rounded-full border border-gray-700/50 overflow-hidden">
                <button 
                  onClick={handleLike}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 border-r border-gray-700/50 transition-colors",
                    isLiked ? "text-rose-500 bg-rose-500/10" : "hover:bg-gray-700/30"
                  )}
                >
                  <ThumbsUp size={18} fill={isLiked ? "currentColor" : "none"} />
                  <span className="text-sm font-bold">{isLiked ? 'Liked' : 'Like'}</span>
                </button>
                <button className="px-4 py-2 hover:bg-gray-700/30 transition-colors text-gray-500">
                  <ThumbsDown size={18} />
                </button>
              </div>
              <button className="flex items-center gap-2 bg-gray-800/50 px-4 py-2 rounded-full border border-gray-700/50 hover:bg-gray-700/30">
                <Share2 size={18} />
              </button>

              <div className="relative">
                <button 
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className="p-2.5 bg-gray-800/50 rounded-full border border-gray-700/50 hover:bg-gray-700/30 text-gray-300 transition-all active:scale-95"
                >
                  <MoreVertical size={20} />
                </button>

                {showMoreMenu && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200">
                    <button 
                      onClick={() => {
                        addToWatchLater(id);
                        setShowMoreMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold hover:bg-white/5 transition-colors border-b border-white/5 text-gray-300"
                    >
                      <Clock size={16} />
                      Save to Watch Later
                    </button>
                    
                    <button 
                      onClick={() => {
                        setShowPlaylistMenu(!showPlaylistMenu);
                        // We don't close MoreMenu so playlist menu stays visible "next" to it or replaces it logic
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold hover:bg-white/5 transition-colors text-gray-300"
                    >
                      <Plus size={16} />
                      Save to Playlist
                    </button>

                    {showPlaylistMenu && (
                      <div className="bg-black/40 border-t border-white/5 max-h-48 overflow-y-auto scrollbar-hide py-1">
                        {playlists.map(p => (
                          <button 
                            key={p.id}
                            onClick={() => {
                              handlePlaylistAdd(p);
                              setShowMoreMenu(false);
                              setShowPlaylistMenu(false);
                            }}
                            className="w-full text-left px-8 py-2.5 text-xs font-bold hover:bg-rose-500/10 hover:text-rose-400 transition-colors text-gray-400"
                          >
                            • {p.title}
                          </button>
                        ))}
                        {playlists.length === 0 && (
                          <div className="px-8 py-2.5 text-[10px] text-gray-500 italic">No playlists created</div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-gray-800/30 rounded-3xl p-6 border border-gray-700/30 space-y-4">
           <div className="flex items-center gap-2 text-sm font-bold">
             <span>{video.views} views</span>
             <span className="w-1 h-1 bg-gray-500 rounded-full" />
             <span>{new Date(video.createdAt).toLocaleDateString()}</span>
           </div>
           <p className="text-sm text-gray-300 leading-relaxed">{video.description}</p>
           <div className="flex flex-wrap gap-2">
             {(Array.isArray(video.tag) ? video.tag : (typeof video.tag === 'string' ? video.tag.split(',') : [])).map((tag, i) => (
               <span key={i} className="text-xs px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full font-bold border border-indigo-500/20">
                 #{tag.trim && typeof tag === 'string' ? tag.trim() : tag}
               </span>
             ))}
           </div>
        </div>

        {/* Comments Section */}
        <div className="space-y-6">
           <h3 className="text-xl font-black">{comments.length} Comments</h3>
           
           <div className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center shrink-0">
               <User size={20} className="text-gray-400" />
             </div>
             <div className="flex-1 relative">
                <input 
                  type="text"
                  placeholder="Add a comment..."
                  className="w-full bg-transparent border-b border-gray-800 focus:border-rose-500 outline-none py-2 transition-all pr-12"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handlePostComment()}
                />
                <button 
                  onClick={handlePostComment}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-rose-500 hover:scale-110 transition-transform"
                >
                   <Send size={18} />
                </button>
             </div>
           </div>

           <div className="space-y-6">
             {comments.map((comment) => (
                <div key={comment.id} className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-xs uppercase shrink-0">
                    {comment.username?.[0] || 'U'}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-rose-400">
                          {comment.username ? `@${comment.username}` : '@Anonymous'}
                        </span>
                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                          • {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      
                      {user && user.id == comment.userId && (
                        <div className="relative">
                          <button 
                            onClick={() => setActiveMenuId(activeMenuId === comment.id ? null : comment.id)}
                            className="p-1.5 hover:bg-gray-800 rounded-full transition-colors text-gray-500 hover:text-white"
                          >
                            <MoreVertical size={16} />
                          </button>
                          
                          {activeMenuId === comment.id && (
                            <div className="absolute right-0 top-full mt-1 w-32 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl z-50 overflow-hidden">
                              <button 
                                onClick={() => {
                                  setEditingCommentId(comment.id);
                                  setEditValue(comment.content);
                                  setActiveMenuId(null);
                                }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold hover:bg-gray-800 transition-colors text-gray-300"
                              >
                                <Pencil size={14} />
                                Edit
                              </button>
                              <button 
                                onClick={() => {
                                  handleDeleteComment(comment.id);
                                  setActiveMenuId(null);
                                }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-bold hover:bg-gray-800 transition-colors text-rose-500"
                              >
                                <Trash2 size={14} />
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {editingCommentId === comment.id ? (
                      <div className="space-y-3 py-1 bg-gray-800/50 p-3 rounded-2xl border border-white/5">
                        <textarea 
                          className="w-full bg-gray-900 rounded-xl px-4 py-3 text-sm outline-none border border-indigo-500/50 resize-none focus:ring-2 ring-indigo-500/20"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          rows={2}
                          autoFocus
                        />
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleUpdateComment(comment.id)}
                            className="px-3 py-1 bg-white text-black rounded-full text-[10px] font-bold"
                          >
                            Save
                          </button>
                          <button 
                            onClick={() => setEditingCommentId(null)}
                            className="px-3 py-1 bg-gray-800 text-white rounded-full text-[10px] font-bold"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-300 leading-relaxed font-medium">{comment.content}</p>
                    )}
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Sidebar Suggestions */}
      <div className="w-full lg:w-[400px] h-full lg:overflow-y-auto scrollbar-hide pb-20 space-y-4 lg:pr-2">
        <h2 className="text-lg font-bold">Up Next</h2>
        <div className="flex flex-col gap-6">
          {suggested.map(v => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoDetail;
