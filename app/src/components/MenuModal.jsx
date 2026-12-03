import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, Bookmark, Palette, Crown, ShoppingBag, Settings, HelpCircle, MessageSquare, Info } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const MenuModal = ({ isOpen, onClose }) => {
  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const menuItems = [
    {
      section: 'Quick Access',
      items: [
        { icon: Bell, label: 'Notifications', action: 'Notifications', badge: 3 },
        { icon: Bookmark, label: 'Saved Content', action: 'Saved Content' },
        { icon: Palette, label: 'App Theme', action: 'App Theme', subtitle: 'Dark' }
      ]
    },
    {
      section: 'Premium',
      items: [
        { icon: Crown, label: 'Upgrade to Pro Player Pass', action: 'Upgrade Pro', premium: true, highlight: true },
        { icon: ShoppingBag, label: 'XP & Outfit Store', action: 'Store', premium: true }
      ]
    },
    {
      section: 'Settings',
      items: [
        { icon: Settings, label: 'Settings', action: 'Settings', hasSubmenu: true },
      ]
    },
    {
      section: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & Support', action: 'Help' },
        { icon: MessageSquare, label: 'Feedback / Suggest Feature', action: 'Feedback' },
        { icon: Info, label: 'About App', action: 'About' }
      ]
    }
  ];

  const settingsSubmenu = [
    { label: 'Account & Privacy', action: 'Account Settings' },
    { label: 'Notifications', action: 'Notification Settings' },
    { label: 'Connected Devices/Apps', action: 'Connected Devices' },
    { label: 'Data Export/Delete', action: 'Data Management' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 bg-gradient-to-b from-purple-900/95 to-indigo-900/95 backdrop-blur-lg rounded-2xl border border-white/10 z-50 overflow-hidden"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-xl font-bold">Menu</h2>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {menuItems.map((section, sectionIndex) => (
                  <div key={sectionIndex}>
                    <h3 className="text-sm font-semibold opacity-60 uppercase tracking-wider mb-3">
                      {section.section}
                    </h3>
                    
                    <div className="space-y-2">
                      {section.items.map((item, itemIndex) => {
                        const Icon = item.icon;
                        return (
                          <motion.button
                            key={itemIndex}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleFeatureClick(item.action)}
                            className={`w-full flex items-center justify-between p-4 rounded-xl transition-colors ${
                              item.highlight 
                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' 
                                : item.premium 
                                  ? 'bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-400/30 hover:bg-yellow-600/30' 
                                  : 'bg-white/5 hover:bg-white/10'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <Icon className={`w-5 h-5 ${
                                item.highlight ? 'text-white' : 
                                item.premium ? 'text-yellow-400' : 
                                'text-white/80'
                              }`} />
                              <div className="text-left">
                                <h4 className={`font-semibold ${
                                  item.highlight ? 'text-white' : 
                                  item.premium ? 'text-yellow-100' : 
                                  'text-white'
                                }`}>
                                  {item.label}
                                </h4>
                                {item.subtitle && (
                                  <p className="text-sm opacity-60">{item.subtitle}</p>
                                )}
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              {item.badge && (
                                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                  {item.badge}
                                </span>
                              )}
                              {item.premium && !item.highlight && (
                                <Crown className="w-4 h-4 text-yellow-400" />
                              )}
                              {item.hasSubmenu && (
                                <span className="text-white/40">›</span>
                              )}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* App Version */}
                <div className="pt-6 border-t border-white/10">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mx-auto flex items-center justify-center">
                      <span className="text-2xl font-bold">T</span>
                    </div>
                    <h4 className="font-bold">Trivork.ai</h4>
                    <p className="text-sm opacity-60">Version 1.0.0</p>
                    <p className="text-xs opacity-40">Transform your life with AI</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MenuModal;