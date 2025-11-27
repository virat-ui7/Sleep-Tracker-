'use client';

import { Navigation } from './Navigation';
import { dummyUser } from '@/lib/dummyData';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export const Sidebar = ({ mobileOpen, onMobileClose }: SidebarProps) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-white border-r border-border h-screen sticky top-0 p-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="relative w-10 h-10 rounded-full overflow-hidden">
              <Image
                src={dummyUser.avatar}
                alt={dummyUser.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-semibold text-text-primary">{dummyUser.name}</p>
              <p className="text-xs text-text-secondary">{dummyUser.subscription}</p>
            </div>
          </div>
          <Navigation />
        </motion.div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 md:hidden"
              onClick={onMobileClose}
            />
            <motion.aside
              initial={{ x: -256 }}
              animate={{ x: 0 }}
              exit={{ x: -256 }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 w-64 bg-white border-r border-border h-screen z-50 p-6 md:hidden"
            >
              <button
                onClick={onMobileClose}
                className="absolute top-4 right-4 text-text-secondary hover:text-text-primary"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
              <div className="flex items-center gap-3 mb-6 mt-8">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={dummyUser.avatar}
                    alt={dummyUser.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-text-primary">{dummyUser.name}</p>
                  <p className="text-xs text-text-secondary">{dummyUser.subscription}</p>
                </div>
              </div>
              <Navigation />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

