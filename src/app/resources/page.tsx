'use client';

import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Sidebar } from '@/components/layout/Sidebar';
import { Card } from '@/components/common/Card';
import { FileText, Book, Video, HelpCircle } from 'lucide-react';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { Menu } from 'lucide-react';

export default function ResourcesPage() {
  const { mobileMenuOpen, openMenu, closeMenu } = useMobileMenu();
  const resources = [
    {
      icon: FileText,
      title: 'Sleep Hygiene Guide',
      description: 'Learn the fundamentals of good sleep hygiene practices.',
      category: 'Guide',
    },
    {
      icon: Book,
      title: 'Circadian Rhythms Explained',
      description: 'Understand how your body\'s internal clock affects sleep.',
      category: 'Article',
    },
    {
      icon: Video,
      title: 'Meditation for Better Sleep',
      description: 'Guided meditation techniques to improve sleep quality.',
      category: 'Video',
    },
    {
      icon: HelpCircle,
      title: 'Common Sleep Disorders',
      description: 'Learn about insomnia, sleep apnea, and other disorders.',
      category: 'Guide',
    },
  ];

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
          <h1 className="text-xl font-bold text-text-primary">Resources</h1>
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
            Resources
          </motion.h1>

          <motion.div
            variants={slideUpVariants}
            custom={1}
            className="grid md:grid-cols-2 gap-6"
          >
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <motion.div
                  key={index}
                  variants={slideUpVariants}
                  custom={index + 2}
                >
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-text-primary">
                            {resource.title}
                          </h3>
                          <span className="text-xs px-2 py-1 bg-surface rounded-full text-text-secondary">
                            {resource.category}
                          </span>
                        </div>
                        <p className="text-text-secondary">{resource.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

