import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Target, BarChart2, Map, PlayCircle, Zap, Shield, ShoppingCart, Utensils, MessageSquare, GitCompare } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const FaceTab = () => {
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
      <motion.h1 variants={itemVariants} className="text-2xl font-bold text-center">Face Glow & Shape Zone</motion.h1>

      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <motion.div whileTap={{scale:0.98}} onClick={() => handleFeatureClick("3D Face Scan")} className="bg-gradient-to-br from-pink-500 to-rose-500 p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer">
          <Camera className="w-10 h-10 mb-2"/>
          <h3 className="font-bold">3D Face Scan</h3>
          <p className="text-xs opacity-80">Detect skin condition</p>
        </motion.div>
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2 flex items-center"><BarChart2 className="w-4 h-4 mr-2 text-pink-300"/>Scan Output</h3>
          <p className="text-sm">Glow %: <span className="font-bold">78%</span></p>
          <p className="text-sm">Acne %: <span className="font-bold">5%</span></p>
          <p className="text-sm">Eye Score: <span className="font-bold">8.5/10</span></p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-black/30 rounded-2xl p-4 border border-white/10">
        <h3 className="font-bold mb-3 flex items-center"><Target className="w-5 h-5 mr-2 text-green-400"/>Set My Goal</h3>
        <div className="flex justify-around">
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Glow Goal")} className="bg-green-600/20 border border-green-500 text-green-300 px-4 py-2 rounded-lg text-sm font-semibold">Glow</motion.button>
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Jawline Goal")} className="bg-white/10 px-4 py-2 rounded-lg text-sm">Jawline</motion.button>
          <motion.button whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Purity Goal")} className="bg-white/10 px-4 py-2 rounded-lg text-sm">Purity</motion.button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2 flex items-center"><Map className="w-4 h-4 mr-2 text-purple-300"/>Face Type Mapping</h3>
          <p className="text-sm">Shape: <span className="font-bold">Diamond</span></p>
          <p className="text-xs mt-1">Suggest: Upward massage strokes.</p>
        </div>
        <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
          <h3 className="font-bold mb-2 flex items-center"><PlayCircle className="w-4 h-4 mr-2 text-pink-400"/>Auto Face Yoga</h3>
          <p className="text-sm">"3-min Jawline Lift"</p>
          <p className="text-xs mt-1">Based on your face & goal.</p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} onClick={() => handleFeatureClick("XP Challenges")} className="bg-gradient-to-br from-yellow-600/30 to-orange-500/30 rounded-2xl p-4 border border-yellow-400/30 cursor-pointer">
        <h3 className="font-bold mb-2 flex items-center"><Zap className="w-5 h-5 mr-2 text-yellow-300"/>XP Challenges for Face</h3>
        <div className="flex justify-between items-center">
          <p className="text-sm">Daily: 3-min Glow Yoga</p>
          <span className="text-sm font-bold text-yellow-300">+20 XP</span>
        </div>
        <p className="text-xs mt-1 opacity-80">Complete tasks to unlock new plans!</p>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-black/30 rounded-2xl p-4 border border-white/10">
        <div className="grid grid-cols-3 gap-2 text-center">
          <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Product Suggestion")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
            <ShoppingCart className="w-6 h-6 mx-auto mb-1 text-pink-300"/>
            <p className="text-xs font-semibold">Products</p>
          </motion.div>
          <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Face Diet Plan")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
            <Utensils className="w-6 h-6 mx-auto mb-1 text-green-300"/>
            <p className="text-xs font-semibold">Face Diet</p>
          </motion.div>
          <motion.div whileTap={{scale:0.95}} onClick={() => handleFeatureClick("Connect to Expert")} className="p-2 bg-white/10 rounded-lg cursor-pointer">
            <MessageSquare className="w-6 h-6 mx-auto mb-1 text-purple-300"/>
            <p className="text-xs font-semibold">Expert</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FaceTab;