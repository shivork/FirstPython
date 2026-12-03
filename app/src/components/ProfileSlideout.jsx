import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Edit, Star, BarChart2, Calendar, Settings, LogOut, Crown, Flame, Wifi, UserCheck, Bookmark } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const ProfileSlideout = ({ isOpen, onClose }) => {
  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const userStats = {
    name: "Shivam",
    handle: "@shivam_glow",
    joined: "Sep 2025",
    level: 2,
    xp: 750,
    mood: "😐 Neutral",
    goal: "Slim",
    totalGlowXp: 430,
    faceScore: "82%",
    moodScore: "7.2/10",
    streak: 5
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 250 }}
            className="fixed left-0 top-0 h-full w-80 bg-gradient-to-b from-purple-900/95 to-indigo-900/95 backdrop-blur-lg border-r border-white/10 z-50 overflow-y-auto"
          >
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Profile</h2>
                <motion.button whileTap={{ scale: 0.95 }} onClick={onClose} className="p-2 rounded-full bg-white/10 hover:bg-white/20">
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* User Identity Card */}
              <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-2xl p-4 border border-purple-400/30">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-1">
                      <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-400 to-purple-600 flex items-center justify-center">
                        <span className="text-white font-bold text-xl">S</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{userStats.name}</h3>
                    <p className="text-purple-300 text-sm">{userStats.handle}</p>
                    <p className="text-xs opacity-70">Joined: {userStats.joined}</p>
                  </div>
                  <motion.button whileTap={{ scale: 0.95 }} onClick={() => handleFeatureClick('Edit Profile')} className="p-2 rounded-full bg-white/10 hover:bg-white/20">
                    <Edit className="w-4 h-4" />
                  </motion.button>
                </div>
                <div className="mt-3 text-xs space-y-1">
                  <p>Glow Level: <span className="font-bold">{userStats.level}</span></p>
                  <p>XP Summary: <span className="font-bold text-yellow-300">{userStats.xp}</span></p>
                  <p>Current Mood: <span className="font-bold">{userStats.mood}</span></p>
                </div>
              </div>

              {/* Personal Stats Board */}
              <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
                <h4 className="font-bold mb-3">Personal Stats</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <p>Total Glow XP: <span className="font-bold">{userStats.totalGlowXp}</span></p>
                  <p>Face Score: <span className="font-bold">{userStats.faceScore}</span></p>
                  <p>Mood Score: <span className="font-bold">{userStats.moodScore}</span></p>
                  <p>Streak: <span className="font-bold">{userStats.streak} Days <Flame className="inline w-4 h-4 text-orange-400"/></span></p>
                </div>
              </div>

              {/* My Healing Journey & Goal */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
                  <h4 className="font-bold mb-2">My Journey</h4>
                  <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Calendar View")} className="flex items-center text-sm w-full"><Calendar className="w-4 h-4 mr-2"/>Calendar</motion.button>
                  <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Milestones")} className="flex items-center text-sm mt-2 w-full"><Star className="w-4 h-4 mr-2"/>Milestones</motion.button>
                </div>
                <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
                  <h4 className="font-bold mb-2">Goal: {userStats.goal}</h4>
                  <p className="text-xs">Plan: Slim Plan</p>
                  <p className="text-xs">Days: 5/30</p>
                  <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Switch Goal")} className="text-xs text-purple-300 mt-2">Switch Goal</motion.button>
                </div>
              </div>

              {/* Connections & Saved */}
              <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Linked Devices")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
                    <Wifi className="w-5 h-5 mx-auto mb-1 text-blue-300"/>
                    <p className="text-xs font-semibold">Sync</p>
                  </motion.div>
                  <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("My Connections")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
                    <UserCheck className="w-5 h-5 mx-auto mb-1 text-green-300"/>
                    <p className="text-xs font-semibold">Experts</p>
                  </motion.div>
                  <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Saved Activities")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
                    <Bookmark className="w-5 h-5 mx-auto mb-1 text-pink-300"/>
                    <p className="text-xs font-semibold">Saved</p>
                  </motion.div>
                </div>
              </div>

              {/* Settings & Logout */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <motion.button whileTap={{ scale: 0.98 }} onClick={() => handleFeatureClick('Settings')} className="w-full flex items-center space-x-3 p-3 rounded-xl bg-white/5 hover:bg-white/10">
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">App Settings</span>
                </motion.button>
                <motion.button whileTap={{ scale: 0.98 }} onClick={() => handleFeatureClick('Logout')} className="w-full flex items-center space-x-3 p-3 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300">
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProfileSlideout;