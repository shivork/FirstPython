import React from 'react';
import { motion } from 'framer-motion';
import { Smile, Zap, BarChart2, BookOpen, PlayCircle, Wind, Star, Utensils, MessageSquare, AlertTriangle } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const MindTab = () => {
  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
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
      <motion.h1 variants={itemVariants} className="text-2xl font-bold text-center">Mental Health & Calm System</motion.h1>

      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-3 flex items-center"><Smile className="w-5 h-5 mr-2 text-yellow-400"/>Mood Tracker</h3>
          <div className="flex justify-around text-2xl">
            <motion.span whileTap={{scale:1.2}} className="cursor-pointer opacity-50">😔</motion.span>
            <motion.span whileTap={{scale:1.2}} className="cursor-pointer p-1 bg-white/20 rounded-full">😐</motion.span>
            <motion.span whileTap={{scale:1.2}} className="cursor-pointer opacity-50">😍</motion.span>
            <motion.span whileTap={{scale:1.2}} className="cursor-pointer opacity-50">😠</motion.span>
          </div>
          <p className="text-xs text-center mt-2">Add a note... (AI tone detection)</p>
        </div>
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2 flex items-center"><BarChart2 className="w-4 h-4 mr-2"/>Summary</h3>
          <p className="text-sm">Mood Score: <span className="font-bold">7.2</span></p>
          <p className="text-sm">Mind XP: <span className="font-bold text-yellow-300">320</span></p>
          <p className="text-sm">Breath Quality: <span className="font-bold text-green-400">Good</span></p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-gradient-to-br from-purple-600/30 to-indigo-500/30 p-4 rounded-2xl border border-purple-400/30">
        <h3 className="font-bold mb-3">Healing Zones</h3>
        <div className="grid grid-cols-2 gap-3">
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Calm Flow")} className="bg-blue-500/50 p-3 rounded-lg text-sm font-semibold">Calm Flow</motion.button>
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Focus Boost")} className="bg-green-500/50 p-3 rounded-lg text-sm font-semibold">Focus Boost</motion.button>
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Sleep Add")} className="bg-indigo-500/50 p-3 rounded-lg text-sm font-semibold">Sleep Add</motion.button>
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Mantra Mode")} className="bg-yellow-500/50 p-3 rounded-lg text-sm font-semibold">Mantra Mode</motion.button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2 flex items-center"><BookOpen className="w-4 h-4 mr-2"/>Daily Reflection</h3>
          <p className="text-xs italic text-purple-300">"Why do you feel overwhelmed?"</p>
          <textarea className="w-full bg-black/30 border border-white/20 rounded-lg mt-2 text-xs p-2 h-12" placeholder="Write or speak..."></textarea>
        </div>
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2 flex items-center"><PlayCircle className="w-4 h-4 mr-2"/>Healing Sounds</h3>
          <p className="text-sm">Now Playing:</p>
          <p className="font-semibold">Rain on Leaves</p>
          <p className="text-xs mt-2">Earn XP per session!</p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-black/30 rounded-2xl p-4 border border-white/10">
        <h3 className="font-bold mb-3 flex items-center"><Wind className="w-5 h-5 mr-2 text-cyan-300"/>Mental Exercises</h3>
        <div className="space-y-2">
          <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("Breath Hold")} className="flex items-center justify-between bg-white/10 p-2 rounded-lg cursor-pointer">
            <p className="text-sm">Breath Hold + Release</p><span className="text-xs text-cyan-300">+10 XP</span>
          </motion.div>
          <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("Let-Go Writing")} className="flex items-center justify-between bg-white/10 p-2 rounded-lg cursor-pointer">
            <p className="text-sm">Let-Go Writing</p><span className="text-xs text-cyan-300">+15 XP</span>
          </motion.div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-black/30 rounded-2xl p-4 border border-white/10">
        <div className="grid grid-cols-3 gap-2 text-center">
          <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Mind Diet")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
            <Utensils className="w-6 h-6 mx-auto mb-1 text-green-300"/>
            <p className="text-xs font-semibold">Mind Diet</p>
          </motion.div>
          <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Connect to Therapist")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
            <MessageSquare className="w-6 h-6 mx-auto mb-1 text-purple-300"/>
            <p className="text-xs font-semibold">Therapist</p>
          </motion.div>
          <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Crisis SOS")} className="p-2 bg-red-500/20 rounded-lg cursor-pointer">
            <AlertTriangle className="w-6 h-6 mx-auto mb-1 text-red-400"/>
            <p className="text-xs font-semibold text-red-300">Crisis Tap</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MindTab;