import React from 'react';
import { motion } from 'framer-motion';
import { Camera, BarChart2, Target, Dumbbell, Zap, Download, ShieldCheck, Calculator, ShoppingCart, MessageSquare } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const BodyTab = () => {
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
      <motion.h1 variants={itemVariants} className="text-2xl font-bold text-center">Body Transformation Hub</motion.h1>

      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("3D Body Scan")} className="bg-gradient-to-br from-blue-600 to-cyan-500 p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer">
          <Camera className="w-10 h-10 mb-2"/>
          <h3 className="font-bold">3D Body Scan</h3>
          <p className="text-xs opacity-80">AI Posture & Symmetry</p>
        </motion.div>
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2 flex items-center"><BarChart2 className="w-4 h-4 mr-2 text-blue-300"/>Body Matrix</h3>
          <p className="text-sm">Symmetry: <span className="font-bold">68%</span></p>
          <p className="text-sm">Muscle %: <span className="font-bold">34.1%</span></p>
          <p className="text-sm">Fat %: <span className="font-bold">22.3%</span></p>
          <p className="text-sm">Posture: <span className="font-bold text-yellow-400">Slight Tilt</span></p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-black/30 rounded-2xl p-4 border border-white/10">
        <h3 className="font-bold mb-3 flex items-center"><Target className="w-5 h-5 mr-2 text-green-400"/>Set My Goal</h3>
        <div className="flex justify-around">
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Slim Goal")} className="bg-green-600/20 border border-green-500 text-green-300 px-4 py-2 rounded-lg text-sm font-semibold">Slim</motion.button>
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Bulk Goal")} className="bg-white/10 px-4 py-2 rounded-lg text-sm">Bulk</motion.button>
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Balance Goal")} className="bg-white/10 px-4 py-2 rounded-lg text-sm">Balance</motion.button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2">Posture Feedback</h3>
          <p className="text-sm text-yellow-300">"Left shoulder tilted 3°"</p>
          <p className="text-xs mt-2">Suggestion: Wall Lean Stretch.</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-600/30 to-orange-500/30 rounded-2xl p-4 border border-yellow-400/30">
          <h3 className="font-bold mb-2 flex items-center"><Zap className="w-4 h-4 mr-1 text-yellow-300"/>XP Challenges</h3>
          <p className="text-xs p-1 bg-black/20 rounded">15 Squats (+15 XP)</p>
          <p className="text-xs p-1 mt-1 bg-black/20 rounded">3-min Yoga (+10 XP)</p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} onClick={() => handleFeatureClick("Weekly Plan Viewer")} className="bg-black/30 rounded-2xl p-4 border border-white/10 flex items-center justify-between cursor-pointer">
        <div className="flex items-center">
          <Dumbbell className="w-6 h-6 mr-3 text-purple-400"/>
          <div>
            <h3 className="font-bold">Weekly Plan Viewer</h3>
            <p className="text-sm opacity-80">Beginner & Pro modes available.</p>
          </div>
        </div>
        <Download className="w-5 h-5"/>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-black/30 rounded-2xl p-4 border border-white/10">
        <div className="grid grid-cols-3 gap-2 text-center">
          <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("AI Workout Suggestions")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
            <ShieldCheck className="w-6 h-6 mx-auto mb-1 text-purple-300"/>
            <p className="text-xs font-semibold">AI Workouts</p>
          </motion.div>
          <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Body Calculator Toolkit")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
            <Calculator className="w-6 h-6 mx-auto mb-1 text-green-300"/>
            <p className="text-xs font-semibold">Toolkit</p>
          </motion.div>
          <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Product Suggestions")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
            <ShoppingCart className="w-6 h-6 mx-auto mb-1 text-pink-300"/>
            <p className="text-xs font-semibold">Products</p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} onClick={() => handleFeatureClick("Connect to Coach")} className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 rounded-2xl flex items-center justify-center text-center cursor-pointer">
        <MessageSquare className="w-5 h-5 mr-3"/>
        <h3 className="font-bold">Connect to Physio/Fitness Coach</h3>
      </motion.div>
    </motion.div>
  );
};

export default BodyTab;