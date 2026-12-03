import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, Award, Lightbulb, ArrowLeft, ArrowRight } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const JourneyTab = () => {
  const [beforeAfterSlider, setBeforeAfterSlider] = useState(50);

  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const progressData = [
    { label: 'Skin Score', current: 85, previous: 72, color: 'from-pink-500 to-rose-500' },
    { label: 'Body Score', current: 78, previous: 65, color: 'from-blue-500 to-cyan-500' },
    { label: 'Mind Score', current: 82, previous: 70, color: 'from-purple-500 to-indigo-500' },
    { label: 'Overall', current: 81, previous: 69, color: 'from-green-500 to-emerald-500' }
  ];

  const milestones = [
    { title: 'First Week Complete', xp: 500, date: '7 days ago', icon: '🎯' },
    { title: 'Glow Master Badge', xp: 1000, date: '5 days ago', icon: '✨' },
    { title: 'Body Transformation', xp: 750, date: '3 days ago', icon: '💪' },
    { title: 'Mind Clarity Level', xp: 600, date: '1 day ago', icon: '🧠' }
  ];

  return (
    <div className="space-y-6">
      {/* Before/After Slider */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl p-6 border border-purple-400/30"
      >
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <TrendingUp className="w-6 h-6 mr-2 text-green-400" />
          Transformation Timeline
        </h2>
        
        <div className="relative bg-black/30 rounded-xl overflow-hidden h-48 mb-4">
          <div className="absolute inset-0 flex">
            <div className="flex-1 bg-gradient-to-r from-gray-600 to-gray-500 flex items-center justify-center">
              <img alt="Before transformation photo" src="https://images.unsplash.com/photo-1573384666857-a70df9f838ca" />
            </div>
            <div className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
              <img alt="After transformation photo" src="https://images.unsplash.com/photo-1590451137522-dd8915d9b5a5" />
            </div>
          </div>
          
          <div 
            className="absolute inset-y-0 bg-white/20 w-1 cursor-col-resize"
            style={{ left: `${beforeAfterSlider}%` }}
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2">
              <ArrowLeft className="w-3 h-3" />
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">30 days ago</span>
          <span className="text-purple-300">Today</span>
        </div>
      </motion.div>

      {/* Progress Graphs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-black/30 rounded-2xl p-6 border border-white/10"
      >
        <h3 className="text-lg font-bold mb-4">Progress Overview</h3>
        
        <div className="space-y-4">
          {progressData.map((item, index) => {
            const improvement = item.current - item.previous;
            const improvementPercent = ((improvement / item.previous) * 100).toFixed(1);
            
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{item.label}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold">{item.current}%</span>
                    <span className="text-green-400 text-sm">+{improvementPercent}%</span>
                  </div>
                </div>
                
                <div className="w-full bg-black/30 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.current}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className={`bg-gradient-to-r ${item.color} h-3 rounded-full relative`}
                  >
                    <div className="absolute right-0 top-0 h-full w-1 bg-white/50 rounded-full"></div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Milestones */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-black/30 rounded-2xl p-6 border border-white/10"
      >
        <h3 className="text-lg font-bold mb-4 flex items-center">
          <Award className="w-5 h-5 mr-2 text-yellow-400" />
          Recent Milestones
        </h3>
        
        <div className="space-y-3">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleFeatureClick(milestone.title)}
              className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 p-4 rounded-xl border border-yellow-400/30 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{milestone.icon}</span>
                  <div>
                    <h4 className="font-semibold">{milestone.title}</h4>
                    <p className="text-sm opacity-60">{milestone.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-yellow-400">+{milestone.xp}</span>
                  <p className="text-xs opacity-60">XP</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl p-6 border border-indigo-400/30"
      >
        <h3 className="text-lg font-bold mb-4 flex items-center">
          <Lightbulb className="w-5 h-5 mr-2 text-yellow-400" />
          AI Insights
        </h3>
        
        <div className="space-y-4">
          <div className="bg-black/20 p-4 rounded-xl">
            <h4 className="font-semibold mb-2">Weekly Summary</h4>
            <p className="text-sm opacity-80">
              Amazing progress this week! Your skin score improved by 13 points, and your consistency with daily scans is paying off.
            </p>
          </div>
          
          <div className="bg-black/20 p-4 rounded-xl">
            <h4 className="font-semibold mb-2">Biggest Improvement</h4>
            <p className="text-sm opacity-80">
              <span className="text-green-400 font-semibold">Skin Health</span> - Your hydration levels and glow score have significantly improved!
            </p>
          </div>
          
          <div className="bg-black/20 p-4 rounded-xl">
            <h4 className="font-semibold mb-2">Next Week Focus</h4>
            <p className="text-sm opacity-80">
              Focus on <span className="text-purple-400 font-semibold">posture improvement</span> to boost your body score even higher.
            </p>
          </div>
        </div>
        
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => handleFeatureClick('Detailed Analytics')}
          className="w-full mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 py-3 rounded-xl font-semibold"
        >
          View Detailed Analytics
        </motion.button>
      </motion.div>
    </div>
  );
};

export default JourneyTab;