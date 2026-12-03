import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Users, Trophy, Hash, Clock, TrendingUp } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const SearchModal = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('people');

  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const searchTabs = [
    { id: 'people', label: 'People', icon: Users },
    { id: 'squads', label: 'Squads', icon: Users },
    { id: 'challenges', label: 'Challenges', icon: Trophy },
    { id: 'hashtags', label: 'Topics', icon: Hash }
  ];

  const searchResults = {
    people: [
      { id: 1, name: 'Alex Chen', username: '@alexglow', avatar: 'A', mutual: 3, verified: true },
      { id: 2, name: 'Maya Patel', username: '@mayafit', avatar: 'M', mutual: 7, verified: false },
      { id: 3, name: 'Jordan Kim', username: '@jordanzen', avatar: 'J', mutual: 2, verified: true },
      { id: 4, name: 'Sam Wilson', username: '@samstrong', avatar: 'S', mutual: 5, verified: false }
    ],
    squads: [
      { id: 1, name: 'Glow Squad', members: 24, category: 'Skincare', joined: false },
      { id: 2, name: 'Fitness Warriors', members: 156, category: 'Body', joined: true },
      { id: 3, name: 'Mind Masters', members: 89, category: 'Mental Health', joined: false },
      { id: 4, name: 'Nutrition Ninjas', members: 67, category: 'Food', joined: false }
    ],
    challenges: [
      { id: 1, name: '#7DayGlow', participants: 2847, trending: true, premium: false },
      { id: 2, name: '#PostureFix', participants: 1523, trending: false, premium: true },
      { id: 3, name: '#MindfulMorning', participants: 3241, trending: true, premium: false },
      { id: 4, name: '#AcneFree', participants: 892, trending: false, premium: false }
    ],
    hashtags: [
      { id: 1, tag: '#7DayGlow', posts: 15420, trending: true },
      { id: 2, tag: '#PostureFix', posts: 8934, trending: false },
      { id: 3, tag: '#AcneFree', posts: 12567, trending: true },
      { id: 4, tag: '#MindfulMorning', posts: 6789, trending: false }
    ]
  };

  const recentSearches = [
    { type: 'person', name: 'Alex Chen', icon: '👤' },
    { type: 'challenge', name: '#7DayGlow', icon: '🏆' },
    { type: 'squad', name: 'Glow Squad', icon: '👥' },
    { type: 'hashtag', name: '#PostureFix', icon: '#️⃣' }
  ];

  const renderSearchResults = () => {
    const results = searchResults[activeTab];
    
    switch (activeTab) {
      case 'people':
        return results.map((person) => (
          <motion.div
            key={person.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleFeatureClick(`View ${person.name}`)}
            className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center font-bold">
                {person.avatar}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-semibold">{person.name}</h4>
                  {person.verified && <span className="text-blue-400">✓</span>}
                </div>
                <p className="text-sm opacity-60">{person.username}</p>
                <p className="text-xs opacity-40">{person.mutual} mutual friends</p>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                handleFeatureClick(`Follow ${person.name}`);
              }}
              className="bg-purple-600 px-4 py-2 rounded-full text-sm font-semibold"
            >
              Follow
            </motion.button>
          </motion.div>
        ));

      case 'squads':
        return results.map((squad) => (
          <motion.div
            key={squad.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleFeatureClick(`View ${squad.name}`)}
            className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-colors"
          >
            <div>
              <h4 className="font-semibold">{squad.name}</h4>
              <p className="text-sm opacity-60">{squad.members} members • {squad.category}</p>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                handleFeatureClick(`Join ${squad.name}`);
              }}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                squad.joined 
                  ? 'bg-green-600 text-white' 
                  : 'bg-blue-600 text-white'
              }`}
            >
              {squad.joined ? 'Joined' : 'Join'}
            </motion.button>
          </motion.div>
        ));

      case 'challenges':
        return results.map((challenge) => (
          <motion.div
            key={challenge.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleFeatureClick(`View ${challenge.name}`)}
            className="p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <h4 className="font-semibold">{challenge.name}</h4>
                {challenge.trending && <TrendingUp className="w-4 h-4 text-orange-400" />}
                {challenge.premium && <span className="text-yellow-400">👑</span>}
              </div>
              <span className="text-sm opacity-60">{challenge.participants.toLocaleString()} joined</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                handleFeatureClick(`Join ${challenge.name}`);
              }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-full text-sm font-semibold"
            >
              Join Challenge
            </motion.button>
          </motion.div>
        ));

      case 'hashtags':
        return results.map((hashtag) => (
          <motion.div
            key={hashtag.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleFeatureClick(`View ${hashtag.tag}`)}
            className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-colors"
          >
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="font-semibold text-purple-400">{hashtag.tag}</h4>
                {hashtag.trending && <TrendingUp className="w-4 h-4 text-orange-400" />}
              </div>
              <p className="text-sm opacity-60">{hashtag.posts.toLocaleString()} posts</p>
            </div>
            <Hash className="w-5 h-5 opacity-40" />
          </motion.div>
        ));

      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 bg-gradient-to-b from-purple-900/95 to-indigo-900/95 backdrop-blur-lg rounded-2xl border border-white/10 z-50 overflow-hidden"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-xl font-bold">Search</h2>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Search Input */}
              <div className="p-6 border-b border-white/10">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 opacity-40" />
                  <input
                    type="text"
                    placeholder="Search people, squads, challenges..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-black/30 border border-white/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              {/* Tabs */}
              <div className="flex space-x-1 p-6 border-b border-white/10">
                {searchTabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <motion.button
                      key={tab.id}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors ${
                        activeTab === tab.id 
                          ? 'bg-purple-600 text-white' 
                          : 'bg-white/5 text-white/60 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{tab.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto">
                {searchQuery ? (
                  <div className="p-6 space-y-3">
                    {renderSearchResults()}
                  </div>
                ) : (
                  <div className="p-6">
                    <h3 className="font-semibold mb-4 flex items-center">
                      <Clock className="w-4 h-4 mr-2 opacity-60" />
                      Recent Searches
                    </h3>
                    <div className="space-y-3">
                      {recentSearches.map((search, index) => (
                        <motion.div
                          key={index}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleFeatureClick(`Search ${search.name}`)}
                          className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-colors"
                        >
                          <span className="text-lg">{search.icon}</span>
                          <div>
                            <h4 className="font-semibold text-sm">{search.name}</h4>
                            <p className="text-xs opacity-60 capitalize">{search.type}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;