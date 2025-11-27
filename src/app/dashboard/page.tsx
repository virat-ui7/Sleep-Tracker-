'use client';

import { useSleepData } from '@/hooks/useSleepData';
import { SleepScoreCard } from '@/components/features/SleepScoreCard';
import { dummySleepInsights, dummyUser } from '@/lib/dummyData';
import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Card } from '@/components/common/Card';
import { Sidebar } from '@/components/layout/Sidebar';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { Menu } from 'lucide-react';
import { Button } from '@/components/common/Button';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { SleepTrendChart } from '@/components/charts/SleepTrendChart';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const { sleepLogs, loading } = useSleepData();
  const { mobileMenuOpen, openMenu, closeMenu } = useMobileMenu();
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const weeklyAverage = sleepLogs.length > 0
    ? sleepLogs.slice(0, 7).reduce((sum, log) => sum + log.duration, 0) / Math.min(sleepLogs.length, 7)
    : 0;

  const consistencyScore = sleepLogs.length >= 7 ? 92 : 0;

  const chartData = sleepLogs.slice(0, 7).map((log) => ({
    date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    duration: log.duration,
    quality: log.quality,
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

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
          <h1 className="text-xl font-bold text-text-primary">Dashboard</h1>
          <div className="w-6" /> {/* Spacer for centering */}
        </div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="p-6 max-w-6xl mx-auto"
        >
          <motion.div
            variants={slideUpVariants}
            custom={0}
            className="hidden md:block mb-8"
          >
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              {getGreeting()}, {user?.name || 'User'}!
            </h1>
            <p className="text-text-secondary">Here's your sleep overview</p>
          </motion.div>

          <motion.div variants={slideUpVariants} custom={1} className="mb-8">
            <SleepScoreCard
              score={dummySleepInsights.lastNight.score}
              quality={dummySleepInsights.lastNight.quality}
              duration={dummySleepInsights.lastNight.duration}
            />
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={slideUpVariants} custom={2} className="mb-8">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <h3 className="text-sm text-text-secondary mb-2">Weekly Average</h3>
                <p className="text-3xl font-bold text-primary">{weeklyAverage.toFixed(1)}h</p>
                <p className="text-sm text-text-secondary mt-1">Last 7 days</p>
              </Card>
              <Card>
                <h3 className="text-sm text-text-secondary mb-2">Consistency</h3>
                <p className="text-3xl font-bold text-primary">{consistencyScore}%</p>
                <p className="text-sm text-text-secondary mt-1">Bedtime consistency</p>
              </Card>
              <Card>
                <h3 className="text-sm text-text-secondary mb-2">Best Night</h3>
                <p className="text-3xl font-bold text-primary">
                  {sleepLogs.length > 0 ? Math.max(...sleepLogs.map(l => l.quality)) : 0}/10
                </p>
                <p className="text-sm text-text-secondary mt-1">Sleep quality</p>
              </Card>
            </div>
          </motion.div>

          {/* This Week's Trends */}
          <motion.div variants={slideUpVariants} custom={3} className="mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4">This Week's Trends</h2>
            <Card>
              <SleepTrendChart data={chartData} />
            </Card>
          </motion.div>

          {/* Log Tonight's Sleep CTA */}
          <motion.div variants={slideUpVariants} custom={4} className="mb-8 text-center">
            <Link href="/sleep-log">
              <Button size="lg">Log Tonight's Sleep</Button>
            </Link>
          </motion.div>

          {/* Recent Logs */}
          <motion.div variants={slideUpVariants} custom={5} className="mt-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Recent Sleep Logs</h2>
            {sleepLogs.length === 0 ? (
              <Card>
                <div className="text-center py-8">
                  <p className="text-text-secondary mb-4">No sleep logs yet.</p>
                  <Link href="/sleep-log">
                    <Button>Log Your First Sleep</Button>
                  </Link>
                </div>
              </Card>
            ) : (
              <div className="space-y-4">
                {sleepLogs.slice(0, 5).map((log) => (
                  <Card key={log.id} className="hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-text-primary">{log.date}</p>
                        <p className="text-sm text-text-secondary">
                          {log.duration}h sleep · Quality: {log.quality}/10
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-text-secondary capitalize">{log.mood}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

