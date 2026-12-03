import React from 'react';
import { motion } from 'framer-motion';
import { Search, MoreVertical } from 'lucide-react';

const TopBar = ({ onProfileClick, onSearchClick, onMenuClick }) => {
  return (
    <div className="fixed top-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-black/30 backdrop-blur-lg border-b border-white/10 z-50">
      <div className="flex items-center justify-between p-4">
        <motion.div 
          className="relative cursor-pointer"
          whileTap={{ scale: 0.95 }}
          onClick={onProfileClick}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-0.5">
            <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-400 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-black animate-pulse"></div>
        </motion.div>

        <motion.div 
          className="flex-1 mx-4 text-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm text-purple-300">"Embrace the glow within you."</p>
        </motion.div>

        <div className="flex items-center space-x-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onSearchClick}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <Search className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onMenuClick}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <MoreVertical className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default TopBar;