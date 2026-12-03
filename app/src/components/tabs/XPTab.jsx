import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trophy, Gift, Zap, Crown, Shirt, Camera, Sparkles } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const XPTab = () => {
  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const currentLevel = 12;
  const currentXP = 2847;
  const nextLevelXP = 3000;
  const xpProgress = (currentXP / nextLevelXP) * 100;

  const badges = [
    { id: 1, name: 'First Scan', icon: '🎯', earned: true, rarity: 'common' },
    { id: 2, name: 'Week Warrior', icon: '⚡', earned: true, rarity: 'rare' },
    { id: 3, name: 'Glow Master', icon: '✨', earned: true, rarity: 'epic' },
    { id: 4, name: 'Body Builder', icon: '💪', earned: false, rarity: 'legendary' },
    { id: 5, name: 'Mind Guru', icon: '🧠', earned: true, rarity: 'rare' },
    { id: 6, name: 'Perfect Week', icon: '🏆', earned: false, rarity: 'epic' }
  ];

  const rewardStore = [
    { id: 1, name: 'Cosmic Avatar', price: 500, type: 'avatar', icon: Crown, rarity: 'epic' },
    { id: 2, name: 'Neon Outfit', price: 300, type: 'outfit', icon: Shirt, rarity: 'rare' },
    { id: 3, name: 'Premium Scan', price: 200, type: 'feature', icon: Camera, rarity: 'common' },
    { id: 4, name: 'Glow Effect', price: 750, type: 'effect', icon: Sparkles, rarity: 'legendary' }
  ];

  const bonusMissions = [
    { id: 1, title: 'Share Your Journey', reward: 100, icon: '📱', progress: 0, max: 1 },
    { id: 2, title: 'Invite 3 Friends', reward: 300, icon: '👥', progress: 1, max: 3 },
    { id: 3, title: 'Complete 5 Scans', reward: 150, icon: '📸', progress: 3, max: 5 },
    { id: 4, title: 'Join a Challenge', reward: 200, icon: '🏆', progress: 0, max: 1 }
  ];

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'from-gray-500 to-gray-600';
      case 'rare': return 'from-blue-500 to-blue-600';
      case 'epic': return 'from-purple-500 to-purple-600';
      case 'legendary': return 'from-yellow-500 to-orange-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* XP Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl p-6 border border-purple-400/30"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center">
            <Star className="w-6 h-6 mr-2 text-yellow-400" />
            Level {currentLevel}
          </h2>
          <div className="text-right">
            <p className="text-2xl font-bold text-yellow-400">{currentXP.toLocaleString()}</p>
            <p className="text-sm opacity-60">XP</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress to Level {currentLevel + 1}</span>
            <span>{currentXP}/{nextLevelXP} XP</span>
          </div>
          <div className="w-full bg-black/30 rounded-full h-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1 }}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 h-4 rounded-full relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-black/30 rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold flex items-center">
            <Trophy className="w-5 h-5 mr-2 text-yellow-400" />
            Badges & Achievements
          </h3>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleFeatureClick('View All Badges')}
            className="text-sm text-purple-300"
          >
            View All
          </motion.button>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleFeatureClick(badge.name)}
              className={`relative p-4 rounded-xl cursor-pointer ${
                badge.earned 
                  ? `bg-gradient-to-r ${getRarityColor(badge.rarity)}` 
                  : 'bg-gray-600/30 opacity-50'
              }`}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">{badge.icon}</div>
                <h4 className="font-semibold text-xs">{badge.name}</h4>
              </div>
              {!badge.earned && (
                <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center">
                  <span className="text-xs">🔒</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Reward Store */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-black/30 rounded-2xl p-6 border border-white/10"
      >
        <h3 className="text-lg font-bold mb-4 flex items-center">
          <Gift className="w-5 h-5 mr-2 text-pink-400" />
          Reward Store
        </h3>
        
        <div className="grid grid-cols-2 gap-3">
          {rewardStore.map((item, index) => {
            const Icon = item.icon;
            const canAfford = currentXP >= item.price;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleFeatureClick(item.name)}
                className={`bg-gradient-to-r ${getRarityColor(item.rarity)} p-4 rounded-xl cursor-pointer ${
                  !canAfford ? 'opacity-50' : ''
                }`}
              >
                <div className="text-center">
                  <Icon className="w-6 h-6 mx-auto mb-2" />
                  <h4 className="font-semibold text-sm mb-1">{item.name}</h4>
                  <div className="flex items-center justify-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-400" />
                    <span className="text-xs font-bold">{item.price}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Bonus XP Missions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl p-6 border border-green-400/30"
      >
        <h3 className="text-lg font-bold mb-4 flex items-center">
          <Zap className="w-5 h-5 mr-2 text-green-400" />
          Bonus XP Missions
        </h3>
        
        <div className="space-y-3">
          {bonusMissions.map((mission, index) => {
            const progressPercent = (mission.progress / mission.max) * 100;
            const isCompleted = mission.progress >= mission.max;
            
            return (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleFeatureClick(mission.title)}
                className={`bg-black/20 p-4 rounded-xl cursor-pointer ${
                  isCompleted ? 'border border-green-400/50' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <span className="text-xl mr-3">{mission.icon}</span>
                    <div>
                      <h4 className="font-semibold text-sm">{mission.title}</h4>
                      <p className="text-xs opacity-60">
                        {mission.progress}/{mission.max} completed
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-green-400">+{mission.reward}</span>
                    <p className="text-xs opacity-60">XP</p>
                  </div>
                </div>
                
                <div className="w-full bg-black/30 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`h-2 rounded-full ${
                      isCompleted 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                        : 'bg-gradient-to-r from-blue-500 to-purple-500'
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default XPTab;