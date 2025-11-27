'use client';

import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Sidebar } from '@/components/layout/Sidebar';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { BookOpen, Video, MessageCircle, Calendar } from 'lucide-react';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { Menu } from 'lucide-react';

export default function CoachingPage() {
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
          <h1 className="text-xl font-bold text-text-primary">Coaching</h1>
          <div className="w-6" />
        </div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="p-6 max-w-6xl mx-auto"
        >
          <motion.h1
            variants={slideUpVariants}
            custom={0}
            className="hidden md:block text-3xl font-bold text-text-primary mb-8"
          >
            Sleep Coaching
          </motion.h1>

          <motion.div
            variants={slideUpVariants}
            custom={1}
            className="grid md:grid-cols-2 gap-6 mb-8"
          >
            <Card>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Sleep Guides</h3>
                  <p className="text-sm text-text-secondary">Learn about sleep science</p>
                </div>
              </div>
              <p className="text-text-secondary mb-4">
                Access comprehensive guides on sleep hygiene, circadian rhythms, and sleep disorders.
              </p>
              <Button variant="outline" size="sm">Explore Guides</Button>
            </Card>

            <Card>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Video className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Video Courses</h3>
                  <p className="text-sm text-text-secondary">Watch expert-led courses</p>
                </div>
              </div>
              <p className="text-text-secondary mb-4">
                Learn from sleep experts through structured video courses and tutorials.
              </p>
              <Button variant="outline" size="sm">View Courses</Button>
            </Card>

            <Card>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Community Support</h3>
                  <p className="text-sm text-text-secondary">Connect with others</p>
                </div>
              </div>
              <p className="text-text-secondary mb-4">
                Join a community of sleep enthusiasts sharing tips and experiences.
              </p>
              <Button variant="outline" size="sm">Join Community</Button>
            </Card>

            <Card>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">1-on-1 Coaching</h3>
                  <p className="text-sm text-text-secondary">Personalized guidance</p>
                </div>
              </div>
              <p className="text-text-secondary mb-4">
                Book sessions with certified sleep coaches for personalized guidance.
              </p>
              <Button variant="outline" size="sm">Book Session</Button>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

