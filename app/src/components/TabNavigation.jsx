import React from 'react';
import { motion } from 'framer-motion';
import { Home, Heart, Smile, Scan, Brain, BarChart } from 'lucide-react';

const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'body', icon: Heart, label: 'Body' },
    { id: 'face', icon: Smile, label: 'Face' },
    { id: 'scan', icon: Scan, label: 'Scan' },
    { id: 'mind', icon: Brain, label: 'Mind' },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-black/40 backdrop-blur-lg border-t border-white/10 z-50">
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex flex-col items-center p-2 rounded-lg transition-colors w-16 ${
                isActive ? 'text-purple-400' : 'text-gray-400'
              }`}
            >
              <div className={`p-2 rounded-full ${isActive ? 'bg-purple-600/30' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs mt-1">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 w-8 h-1 bg-purple-400 rounded-full"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default TabNavigation;