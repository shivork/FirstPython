import React from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, MessageCircle, Plus, Crown, Flame, Heart, Share2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const CommunityTab = () => {
  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const activeChallenges = [
    {
      id: 1,
      name: '#7DayGlow',
      participants: 2847,
      daysLeft: 4,
      reward: 500,
      progress: 43,
      joined: true
    },
    {
      id: 2,
      name: '#PostureFix',
      participants: 1523,
      daysLeft: 12,
      reward: 750,
      progress: 0,
      joined: false
    },
    {
      id: 3,
      name: '#MindfulMorning',
      participants: 3241,
      daysLeft: 8,
      reward: 400,
      progress: 0,
      joined: false
    }
  ];

  const leaderboards = [
    { name: 'Alex Chen', score: 2847, rank: 1, avatar: 'A', trend: 'up' },
    { name: 'Maya Patel', score: 2756, rank: 2, avatar: 'M', trend: 'same' },
    { name: 'You', score: 2634, rank: 3, avatar: 'S', trend: 'up', isUser: true },
    { name: 'Jordan Kim', score: 2521, rank: 4, avatar: 'J', trend: 'down' },
    { name: 'Sam Wilson', score: 2498, rank: 5, avatar: 'S', trend: 'up' }
  ];

  const squads = [
    { id: 1, name: 'Glow Squad', members: 24, category: 'Skincare', joined: true },
    { id: 2, name: 'Fitness Warriors', members: 156, category: 'Body', joined: false },
    { id: 3, name: 'Mind Masters', members: 89, category: 'Mental Health', joined: true }
  ];

  const socialFeed = [
    {
      id: 1,
      user: 'Alex Chen',
      avatar: 'A',
      action: 'completed the #7DayGlow challenge!',
      time: '2h ago',
      likes: 24,
      image: true
    },
    {
      id: 2,
      user: 'Maya Patel',
      avatar: 'M',
      action: 'unlocked the Glow Master badge ✨',
      time: '4h ago',
      likes: 18,
      image: false
    },
    {
      id: 3,
      user: 'Jordan Kim',
      avatar: 'J',
      action: 'shared their transformation journey',
      time: '6h ago',
      likes: 32,
      image: true
    }
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return '↗️';
      case 'down': return '↘️';
      default: return '➡️';
    }
  };

  return (
    <div className="space-y-6">
      {/* Active Challenges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl p-6 border border-purple-400/30"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center">
            <Trophy className="w-6 h-6 mr-2 text-yellow-400" />
            Challenges
          </h2>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleFeatureClick('Create Challenge')}
            className="bg-purple-600 p-2 rounded-full"
          >
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>
        
        <div className="space-y-3">
          {activeChallenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleFeatureClick(challenge.name)}
              className={`p-4 rounded-xl cursor-pointer ${
                challenge.joined 
                  ? 'bg-gradient-to-r from-green-600/30 to-emerald-600/30 border border-green-400/30' 
                  : 'bg-black/20'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold">{challenge.name}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-400 font-bold">+{challenge.reward} XP</span>
                  {challenge.joined && <span className="text-green-400">✓</span>}
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm opacity-80 mb-2">
                <span>{challenge.participants.toLocaleString()} participants</span>
                <span>{challenge.daysLeft} days left</span>
              </div>
              
              {challenge.joined && (
                <div className="w-full bg-black/30 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                    style={{ width: `${challenge.progress}%` }}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Leaderboards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-black/30 rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold flex items-center">
            <Crown className="w-5 h-5 mr-2 text-yellow-400" />
            Leaderboard
          </h3>
          <div className="flex space-x-2">
            <button className="text-xs bg-purple-600 px-3 py-1 rounded-full">Friends</button>
            <button className="text-xs bg-gray-600 px-3 py-1 rounded-full opacity-60">Global</button>
          </div>
        </div>
        
        <div className="space-y-2">
          {leaderboards.map((user, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center justify-between p-3 rounded-xl ${
                user.isUser ? 'bg-purple-600/30 border border-purple-400/50' : 'bg-white/5'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  user.rank === 1 ? 'bg-yellow-500' : 
                  user.rank === 2 ? 'bg-gray-400' : 
                  user.rank === 3 ? 'bg-orange-500' : 
                  'bg-purple-600'
                }`}>
                  {user.rank <= 3 ? ['🥇', '🥈', '🥉'][user.rank - 1] : user.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{user.name}</h4>
                  <p className="text-xs opacity-60">#{user.rank}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-bold">{user.score.toLocaleString()}</span>
                <span className="text-xs">{getTrendIcon(user.trend)}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Squads */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-black/30 rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold flex items-center">
            <Users className="w-5 h-5 mr-2 text-blue-400" />
            My Squads
          </h3>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleFeatureClick('Join Squad')}
            className="text-sm text-blue-300"
          >
            Join More
          </motion.button>
        </div>
        
        <div className="space-y-3">
          {squads.map((squad, index) => (
            <motion.div
              key={squad.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleFeatureClick(squad.name)}
              className={`p-4 rounded-xl cursor-pointer flex items-center justify-between ${
                squad.joined ? 'bg-blue-600/30 border border-blue-400/30' : 'bg-gray-600/20'
              }`}
            >
              <div>
                <h4 className="font-semibold">{squad.name}</h4>
                <p className="text-sm opacity-60">{squad.members} members • {squad.category}</p>
              </div>
              <div className="flex items-center space-x-2">
                {squad.joined && <MessageCircle className="w-4 h-4 text-blue-400" />}
                <span className="text-xs bg-black/30 px-2 py-1 rounded-full">
                  {squad.joined ? 'Joined' : 'Join'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Social Feed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-black/30 rounded-2xl p-6 border border-white/10"
      >
        <h3 className="text-lg font-bold mb-4 flex items-center">
          <Flame className="w-5 h-5 mr-2 text-orange-400" />
          Community Feed
        </h3>
        
        <div className="space-y-4">
          {socialFeed.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 p-4 rounded-xl"
            >
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center font-bold text-sm">
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-semibold text-sm">{post.user}</span>
                    <span className="text-xs opacity-60">{post.time}</span>
                  </div>
                  <p className="text-sm opacity-80 mb-3">{post.action}</p>
                  
                  {post.image && (
                    <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 h-32 rounded-lg mb-3 flex items-center justify-center">
                      <img alt="User transformation photo" src="https://images.unsplash.com/photo-1677695959861-5b875fd70a21" />
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-4">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleFeatureClick('Like Post')}
                      className="flex items-center space-x-1 text-sm"
                    >
                      <Heart className="w-4 h-4 text-red-400" />
                      <span>{post.likes}</span>
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleFeatureClick('Share Post')}
                      className="flex items-center space-x-1 text-sm opacity-60"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => handleFeatureClick('Load More Posts')}
          className="w-full mt-4 text-purple-300 text-sm font-medium"
        >
          Load More Posts
        </motion.button>
      </motion.div>
    </div>
  );
};

export default CommunityTab;