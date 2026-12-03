import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Smile, Heart, Camera, Plus, History, BarChart, Zap, GitCompare } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const ScanTab = () => {
  const [activeScan, setActiveScan] = useState('food');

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

  const scanContent = {
    food: (
      <motion.div key="food" variants={itemVariants} className="bg-gradient-to-br from-green-600/30 to-emerald-500/30 p-6 rounded-2xl border border-green-400/30">
        <h2 className="text-xl font-bold mb-4">Scan Food</h2>
        <div className="grid grid-cols-2 gap-4">
          <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("Camera Scan")} className="bg-green-500 p-4 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer">
            <Camera className="w-8 h-8 mb-2"/>
            <h3 className="font-semibold">Camera/Barcode</h3>
          </motion.div>
          <div className="bg-black/20 p-4 rounded-xl">
            <h4 className="font-semibold text-sm mb-1">AI Output:</h4>
            <p className="text-xs">Calories: ~350</p>
            <p className="text-xs">Protein: ~15g</p>
            <p className="text-xs">Sugar: ~20g</p>
          </div>
        </div>
        <div className="mt-4 bg-black/20 p-3 rounded-lg">
          <h4 className="font-semibold text-sm">AI Suggestion:</h4>
          <p className="text-xs mt-1">Replace protein bar with a handful of nuts.</p>
        </div>
        <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Add to Log")} className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center">
          <Plus className="w-4 h-4 mr-1"/> Add to Log (+5 XP)
        </motion.button>
      </motion.div>
    ),
    face: (
      <motion.div key="face" variants={itemVariants} className="bg-gradient-to-br from-pink-600/30 to-rose-500/30 p-6 rounded-2xl border border-pink-400/30">
        <h2 className="text-xl font-bold mb-4">Scan Face</h2>
        <div className="grid grid-cols-2 gap-4">
          <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("3D Face Scan")} className="bg-pink-500 p-4 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer">
            <Camera className="w-8 h-8 mb-2"/>
            <h3 className="font-semibold">3D Grid Scan</h3>
          </motion.div>
          <div className="bg-black/20 p-4 rounded-xl">
            <h4 className="font-semibold text-sm mb-1">AI Output:</h4>
            <p className="text-xs">Skin Type: Oily</p>
            <p className="text-xs">Glow %: 78%</p>
            <p className="text-xs">Acne %: 5%</p>
            <p className="text-xs">Smile %: 85%</p>
          </div>
        </div>
        <div className="mt-4 bg-black/20 p-3 rounded-lg">
          <h4 className="font-semibold text-sm">AI Suggestion:</h4>
          <p className="text-xs mt-1">Try 3-min glow yoga & a cucumber mask.</p>
        </div>
      </motion.div>
    ),
    body: (
      <motion.div key="body" variants={itemVariants} className="bg-gradient-to-br from-blue-600/30 to-cyan-500/30 p-6 rounded-2xl border border-blue-400/30">
        <h2 className="text-xl font-bold mb-4">Scan Body (Shortcut)</h2>
        <div className="grid grid-cols-2 gap-4">
          <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("3D Body Scan")} className="bg-blue-500 p-4 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer">
            <Camera className="w-8 h-8 mb-2"/>
            <h3 className="font-semibold">Full Body Scan</h3>
          </motion.div>
          <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("Compare Scans")} className="bg-white/10 p-4 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer">
            <GitCompare className="w-8 h-8 mb-2"/>
            <h3 className="font-semibold">Compare Progress</h3>
          </motion.div>
        </div>
        <p className="text-center text-xs mt-4 opacity-80">Same powerful scan from the Body Tab, right here for convenience.</p>
      </motion.div>
    ),
  };

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 variants={itemVariants} className="text-2xl font-bold text-center">Smart Multi-Scanner</motion.h1>

      <motion.div variants={itemVariants} className="flex justify-around bg-black/30 p-2 rounded-full border border-white/10">
        <motion.button onClick={() => setActiveScan('food')} whileTap={{scale:0.95}} className={`px-6 py-2 rounded-full text-sm font-semibold flex items-center transition-colors ${activeScan === 'food' ? 'bg-purple-600' : 'text-white/60'}`}><Utensils className="w-4 h-4 mr-2"/>Food</motion.button>
        <motion.button onClick={() => setActiveScan('face')} whileTap={{scale:0.95}} className={`px-6 py-2 rounded-full text-sm flex items-center transition-colors ${activeScan === 'face' ? 'bg-purple-600' : 'text-white/60'}`}><Smile className="w-4 h-4 mr-2"/>Face</motion.button>
        <motion.button onClick={() => setActiveScan('body')} whileTap={{scale:0.95}} className={`px-6 py-2 rounded-full text-sm flex items-center transition-colors ${activeScan === 'body' ? 'bg-purple-600' : 'text-white/60'}`}><Heart className="w-4 h-4 mr-2"/>Body</motion.button>
      </motion.div>

      <AnimatePresence mode="wait">
        {scanContent[activeScan]}
      </AnimatePresence>

      <motion.div variants={itemVariants} className="bg-gradient-to-br from-purple-600/30 to-indigo-500/30 p-6 rounded-2xl border border-purple-400/30">
        <h2 className="text-xl font-bold mb-4 flex items-center"><BarChart className="w-5 h-5 mr-2"/>Unified Summary</h2>
        <p className="text-sm">Items Scanned Today: <span className="font-bold">3</span></p>
        <p className="text-sm">XP Earned Today: <span className="font-bold text-yellow-300">+45 XP</span></p>
        <div className="mt-4 bg-black/20 p-3 rounded-lg">
          <h4 className="font-semibold text-sm flex items-center"><Zap className="w-4 h-4 mr-1 text-yellow-300"/>AI Suggestion:</h4>
          <p className="text-xs mt-1">Your water intake is low. Time to hydrate! | Try 2-min yoga.</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ScanTab;