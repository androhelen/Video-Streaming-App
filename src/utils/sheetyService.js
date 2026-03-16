import axios from 'axios';
import { CONFIG } from '../config';

const api = axios.create({
  baseURL: CONFIG.SHEETY_API_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

/**
 * MockForge API uses a standard format where GET returns an array of objects
 * and POST/PUT operations accept the object directly.
 */

export const SheetyService = {
  // Users
  getUsers: () => api.get('/users').then(res => res.data || []),
  addUser: (userData) => api.post('/users', userData).then(res => res.data || userData),
  
  // Channels
  getChannels: () => api.get('/channels').then(res => res.data || []),
  getChannelByOwner: (ownerId) => api.get('/channels').then(res => (res.data || []).filter(c => c.ownerId == ownerId)),
  createChannel: (channelData) => api.post('/channels', channelData).then(res => res.data || channelData),
  
  // Videos
  getVideos: () => api.get('/videos').then(res => res.data || []),
  addVideo: (videoData) => api.post('/videos', videoData).then(res => res.data || videoData),
  getVideoById: (id) => api.get('/videos').then(res => (res.data || []).find(v => v.id == id)),
  
  // Playlists
  getPlaylists: (userId) => api.get('/playlists').then(res => (res.data || []).filter(p => p.userId == userId)),
  createPlaylist: (playlistData) => api.post('/playlists', playlistData).then(res => res.data || playlistData),
  updatePlaylist: (id, playlistData) => api.patch(`/playlists/${id}`, playlistData).then(res => res.data || playlistData),
  deletePlaylist: (id) => api.delete(`/playlists/${id}`),
  
  // Watch Later
  getWatchLater: (userId) => api.get('/watchLater').then(res => (res.data || []).filter(w => w.userId == userId)),
  addToWatchLater: (watchLaterData) => api.post('/watchLater', watchLaterData).then(res => res.data || watchLaterData),
  removeFromWatchLater: (id) => api.delete(`/watchLater/${id}`),
  
  // Comments
  getComments: (videoId) => api.get('/comments').then(res => (res.data || []).filter(c => c.videoId == videoId)),
  addComment: (commentData) => api.post('/comments', commentData).then(res => res.data || commentData),
  updateComment: (id, commentData) => api.patch(`/comments/${id}`, commentData).then(res => res.data || commentData),
  deleteComment: (id) => api.delete(`/comments/${id}`),
  
  // Likes
  getLikes: (videoId) => api.get('/likes').then(res => (res.data || []).filter(l => l.videoId == videoId)),
  toggleLike: (likeData) => api.post('/likes', likeData),
  
  // Subscriptions
  getSubscriptions: (userId) => api.get('/subscriptions').then(res => (res.data || []).filter(s => s.userId == userId)),
  toggleSubscription: (subscriptionData) => api.post('/subscriptions', subscriptionData),
};
