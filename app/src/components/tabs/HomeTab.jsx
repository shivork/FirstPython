import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Flame, Droplets, Utensils, Brain, Smile, Heart, PlayCircle, Plus, Sparkles } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const HomeTab = ({ setActiveTab }) => {
  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* User Identity & Daily Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl p-4 border border-purple-400/30">
          <h2 className="font-bold text-lg">Shivam</h2>
          <p className="text-sm text-purple-300">Goal: Slim</p>
          <div className="mt-2">
            <p className="text-xs">Glow Level: <span className="font-bold">2</span></p>
            <p className="text-xs">XP: <span className="font-bold text-yellow-400">430 Glow / 320 Mind</span></p>
          </div>
        </div>
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-sm mb-1"><span><Utensils className="inline w-4 h-4 mr-1 text-orange-400"/>Calories</span><span>820/1800</span></div>
          <div className="flex items-center justify-between text-sm mb-1"><span><Heart className="inline w-4 h-4 mr-1 text-red-400"/>Protein</span><span>35/75g</span></div>
          <div className="flex items-center justify-between text-sm mb-1"><span><Droplets className="inline w-4 h-4 mr-1 text-blue-400"/>Water</span><span>1.3/2.5L</span></div>
          <div className="flex items-center justify-between text-sm"><span><Brain className="inline w-4 h-4 mr-1 text-green-400"/>Mood</span><span>7.2</span></div>
          <div className="flex items-center justify-between text-sm mt-1"><span><Flame className="inline w-4 h-4 mr-1 text-yellow-400"/>Streak</span><span>Day 5</span></div>
        </div>
      </motion.div>

      {/* Today's Tasks */}
      <motion.div variants={itemVariants} className="bg-black/30 rounded-2xl p-4 border border-white/10">
        <h3 className="font-bold mb-3 text-lg">Today's Tasks</h3>
        <div className="space-y-3">
          <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("Face Yoga")} className="flex items-center justify-between bg-white/10 p-3 rounded-lg cursor-pointer">
            <div className="flex items-center"><Smile className="w-5 h-5 mr-3 text-pink-400"/><span>Face Yoga Video</span></div>
            <PlayCircle className="w-6 h-6 text-purple-400"/>
          </motion.div>
          <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("Body Workout")} className="flex items-center justify-between bg-white/10 p-3 rounded-lg cursor-pointer">
            <div className="flex items-center"><Heart className="w-5 h-5 mr-3 text-blue-400"/><span>Body Workout</span></div>
            <PlayCircle className="w-6 h-6 text-purple-400"/>
          </motion.div>
          <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("Calm Sound")} className="flex items-center justify-between bg-white/10 p-3 rounded-lg cursor-pointer">
            <div className="flex items-center"><Brain className="w-5 h-5 mr-3 text-green-400"/><span>Calm Sound</span></div>
            <PlayCircle className="w-6 h-6 text-purple-400"/>
          </motion.div>
        </div>
      </motion.div>

      {/* AI Suggestions & Challenges */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10 space-y-2">
          <h3 className="font-bold mb-2">AI Suggestions</h3>
          <p className="text-xs p-2 bg-white/5 rounded">☀️ Morning: Start with sun salutations.</p>
          <p className="text-xs p-2 bg-white/5 rounded">🥗 Food: Try a quinoa salad for lunch.</p>
          <p className="text-xs p-2 bg-white/5 rounded">🌙 Evening: Listen to calm rain sounds.</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600/30 to-cyan-600/30 rounded-2xl p-4 border border-blue-400/30 flex flex-col justify-between">
          <div>
            <h3 className="font-bold">Day 5: Slim Plan</h3>
            <p className="text-sm mt-1">XP Bonus: <span className="font-bold text-yellow-300">+50</span></p>
          </div>
          <div className="mt-2">
            <p className="text-xs">Next level at 500 XP</p>
            <div className="w-full bg-black/30 rounded-full h-2 mt-1">
              <div className="bg-blue-400 h-2 rounded-full" style={{width: '86%'}}></div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Food Log & Mood Zone */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2">Food Log</h3>
          <p className="text-sm">Last Meal: <span className="font-semibold">Sprouts</span></p>
          <p className="text-xs text-green-400">Approved ✅</p>
          <motion.button whileTap={{scale:0.95}} onClick={() => setActiveTab('scan')} className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center">
            <Plus className="w-4 h-4 mr-1"/> Add Scan
          </motion.button>
        </div>
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2">Mind Zone</h3>
          <p className="text-sm">Mood: <span className="font-semibold">😐 7.2 / 10</span></p>
          <p className="text-xs text-purple-300 italic">"What distracted you today?"</p>
          <motion.button whileTap={{scale:0.95}} onClick={() => setActiveTab('mind')} className="w-full mt-3 bg-purple-600 text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center">
            <Sparkles className="w-4 h-4 mr-1"/> Calm Flow
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HomeTab;