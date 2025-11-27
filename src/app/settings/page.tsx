'use client';

import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Sidebar } from '@/components/layout/Sidebar';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';
import Image from 'next/image';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { Menu } from 'lucide-react';

export default function SettingsPage() {
  const { user } = useAuth();
  const { mobileMenuOpen, openMenu, closeMenu } = useMobileMenu();

  return (
    <div className="flex">
      <Sidebar mobileOpen={mobileMenuOpen} onMobileClose={closeMenu} />
      <div className="flex-1">
        <div className="md:hidden p-4 border-b border-border flex items-center justify-between">
          <button
            onClick={openMenu}
            className="text-text-primary"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-xl font-bold text-text-primary">Settings</h1>
          <div className="w-6" />
        </div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="p-6 max-w-4xl mx-auto"
        >
          <motion.h1
            variants={slideUpVariants}
            custom={0}
            className="hidden md:block text-3xl font-bold text-text-primary mb-8"
          >
            Settings
          </motion.h1>

          {user && (
            <>
              <motion.div variants={slideUpVariants} custom={1} className="mb-8">
                <Card>
                  <h2 className="text-xl font-semibold text-text-primary mb-4">Profile</h2>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden">
                      <Image
                        src={user.avatar}
                        alt={user.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-text-primary">{user.name}</p>
                      <p className="text-text-secondary">{user.email}</p>
                    </div>
                  </div>
                  <Button variant="outline">Edit Profile</Button>
                </Card>
              </motion.div>

              <motion.div variants={slideUpVariants} custom={2} className="mb-8">
                <Card>
                  <h2 className="text-xl font-semibold text-text-primary mb-4">Sleep Preferences</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Sleep Goal (hours)
                      </label>
                      <input
                        type="number"
                        defaultValue={user.sleepGoal}
                        className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Timezone
                      </label>
                      <select className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                        <option value={user.timezone}>{user.timezone}</option>
                      </select>
                    </div>
                    <Button>Save Preferences</Button>
                  </div>
                </Card>
              </motion.div>

              <motion.div variants={slideUpVariants} custom={3}>
                <Card>
                  <h2 className="text-xl font-semibold text-text-primary mb-4">Subscription</h2>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-text-primary capitalize">
                        {user.subscription.replace('_', ' ')}
                      </p>
                      <p className="text-sm text-text-secondary">Manage your subscription</p>
                    </div>
                    <Button variant="outline">Manage</Button>
                  </div>
                </Card>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

