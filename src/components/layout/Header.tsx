'use client';

import Link from 'next/link';
import { Button } from '@/components/common/Button';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-border sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-primary"
            >
              SleepVital
            </motion.div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-text-secondary hover:text-primary transition-colors">
              Dashboard
            </Link>
            <Link href="/sleep-log" className="text-text-secondary hover:text-primary transition-colors">
              Log Sleep
            </Link>
            <Link href="/insights" className="text-text-secondary hover:text-primary transition-colors">
              Insights
            </Link>
            <Link href="/coaching" className="text-text-secondary hover:text-primary transition-colors">
              Coaching
            </Link>
            <Link href="/resources" className="text-text-secondary hover:text-primary transition-colors">
              Resources
            </Link>
            <Link href="/pricing" className="text-text-secondary hover:text-primary transition-colors">
              Pricing
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" size="sm">Login</Button>
            </Link>
            <Link href="/auth/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>

          <button
            className="md:hidden text-text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 space-y-4 pb-4"
          >
            <Link href="/dashboard" className="block text-text-secondary hover:text-primary">
              Dashboard
            </Link>
            <Link href="/sleep-log" className="block text-text-secondary hover:text-primary">
              Log Sleep
            </Link>
            <Link href="/insights" className="block text-text-secondary hover:text-primary">
              Insights
            </Link>
            <Link href="/coaching" className="block text-text-secondary hover:text-primary">
              Coaching
            </Link>
            <Link href="/resources" className="block text-text-secondary hover:text-primary">
              Resources
            </Link>
            <Link href="/pricing" className="block text-text-secondary hover:text-primary">
              Pricing
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Link href="/auth/login">
                <Button variant="ghost" size="sm" className="w-full">Login</Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm" className="w-full">Get Started</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
};

