'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-primary mb-4"
            >
              SleepVital
            </motion.div>
            <p className="text-text-secondary text-sm">
              Understand your sleep patterns. Optimize your health.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/dashboard" className="text-text-secondary hover:text-primary">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-text-secondary hover:text-primary">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/coaching" className="text-text-secondary hover:text-primary">
                  Coaching
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-text-secondary hover:text-primary">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/resources" className="text-text-secondary hover:text-primary">
                  Sleep Guide
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-text-secondary hover:text-primary">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-text-secondary hover:text-primary">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-text-secondary hover:text-primary">
                  About
                </Link>
              </li>
              <li>
                <Link href="/sleep-science" className="text-text-secondary hover:text-primary">
                  Sleep Science
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-text-secondary hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-text-secondary hover:text-primary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/gdpr" className="text-text-secondary hover:text-primary">
                  GDPR
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="text-text-secondary hover:text-primary">
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-text-secondary">
              &copy; {new Date().getFullYear()} SleepVital. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="https://twitter.com/sleepvital"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                Twitter
              </a>
              <a
                href="https://facebook.com/sleepvital"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com/sleepvital"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

