'use client';

import { Card } from '@/components/common/Card';
import { motion } from 'framer-motion';

interface SleepScoreProps {
  score: number;
  quality: number;
  duration: number;
}

export const SleepScoreCard = ({ score, quality, duration }: SleepScoreProps) => {
  return (
    <Card animated>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h3 className="text-lg font-semibold text-text-primary mb-6">Sleep Score</h3>
        <motion.div
          className="flex justify-center items-center mb-6"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
            <div className="text-4xl font-bold text-white">{score}</div>
          </div>
        </motion.div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-text-secondary">Quality</p>
            <p className="text-2xl font-bold text-primary">{quality}/10</p>
          </div>
          <div>
            <p className="text-sm text-text-secondary">Duration</p>
            <p className="text-2xl font-bold text-primary">{duration}h</p>
          </div>
        </div>
      </motion.div>
    </Card>
  );
};

