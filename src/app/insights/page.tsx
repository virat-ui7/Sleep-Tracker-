'use client';

import { useInsights } from '@/hooks/useInsights';
import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Sidebar } from '@/components/layout/Sidebar';
import { RecommendationCard } from '@/components/features/RecommendationCard';
import { Card } from '@/components/common/Card';
import { SleepTrendChart } from '@/components/charts/SleepTrendChart';
import { SleepStagesChart } from '@/components/charts/SleepStagesChart';
import { CorrelationChart } from '@/components/charts/CorrelationChart';
import { useSleepData } from '@/hooks/useSleepData';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { Menu } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function InsightsPage() {
  const { insights, loading } = useInsights();
  const { sleepLogs } = useSleepData();
  const { mobileMenuOpen, openMenu, closeMenu } = useMobileMenu();
  const { user } = useAuth();
  const router = useRouter();
  const [dayRange, setDayRange] = useState<'7' | '30' | '90'>('7');
  const isFreeUser = user?.subscription === 'free';

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const getChartData = (range: number) => {
    return sleepLogs.slice(0, range).map((log) => ({
      date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      duration: log.duration,
      quality: log.quality,
    }));
  };

  const chartData = getChartData(parseInt(dayRange));

  const sleepStagesData = [
    { name: 'Light', value: 40, color: '#3B82F6' },
    { name: 'Deep', value: 30, color: '#8B5CF6' },
    { name: 'REM', value: 30, color: '#14B8A6' },
  ];

  const correlationData = sleepLogs.map((log) => ({
    x: log.quality,
    y: log.duration,
    name: log.date,
  }));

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
          <h1 className="text-xl font-bold text-text-primary">Insights</h1>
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
            Sleep Insights
          </motion.h1>

          {insights && (
            <>
              {/* Averages */}
              <motion.div
                variants={slideUpVariants}
                custom={1}
                className="grid md:grid-cols-3 gap-6 mb-8"
              >
                <Card>
                  <h3 className="text-sm text-text-secondary mb-2">Last Night</h3>
                  <p className="text-3xl font-bold text-primary">{insights.lastNight.score}</p>
                  <p className="text-sm text-text-secondary mt-1">
                    {insights.lastNight.duration}h · Quality: {insights.lastNight.quality}/10
                  </p>
                </Card>
                <Card>
                  <h3 className="text-sm text-text-secondary mb-2">Weekly Average</h3>
                  <p className="text-3xl font-bold text-primary">{insights.weeklyAverage.score}</p>
                  <p className="text-sm text-text-secondary mt-1">
                    {insights.weeklyAverage.duration}h · Quality: {insights.weeklyAverage.quality}/10
                  </p>
                </Card>
                <Card>
                  <h3 className="text-sm text-text-secondary mb-2">Monthly Average</h3>
                  <p className="text-3xl font-bold text-primary">{insights.monthlyAverage.score}</p>
                  <p className="text-sm text-text-secondary mt-1">
                    {insights.monthlyAverage.duration}h · Quality: {insights.monthlyAverage.quality}/10
                  </p>
                </Card>
              </motion.div>

              {/* Day Range Selector */}
              <motion.div variants={slideUpVariants} custom={2} className="mb-4">
                <div className="flex gap-2">
                  <Button
                    variant={dayRange === '7' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setDayRange('7')}
                  >
                    7 Days
                  </Button>
                  <Button
                    variant={dayRange === '30' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setDayRange('30')}
                  >
                    30 Days
                  </Button>
                  <Button
                    variant={dayRange === '90' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setDayRange('90')}
                  >
                    90 Days
                  </Button>
                </div>
              </motion.div>

              {/* Chart */}
              <motion.div variants={slideUpVariants} custom={3} className="mb-8">
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Sleep Trends</h3>
                  <SleepTrendChart data={chartData} />
                </Card>
              </motion.div>

              {/* Sleep Stages Chart */}
              {!isFreeUser && (
                <motion.div variants={slideUpVariants} custom={4} className="mb-8">
                  <Card>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Sleep Stages</h3>
                    <SleepStagesChart data={sleepStagesData} />
                  </Card>
                </motion.div>
              )}

              {/* Sleep Debt */}
              {!isFreeUser && (
                <motion.div variants={slideUpVariants} custom={5} className="mb-8">
                  <Card>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Sleep Debt</h3>
                    <div className="text-center">
                      <p className="text-4xl font-bold text-primary mb-2">-2.5h</p>
                      <p className="text-text-secondary">Cumulative sleep debt this week</p>
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Correlation Charts */}
              {!isFreeUser && (
                <>
                  <motion.div variants={slideUpVariants} custom={6} className="mb-8">
                    <Card>
                      <h3 className="text-lg font-semibold text-text-primary mb-4">Sleep vs Quality</h3>
                      <CorrelationChart
                        data={correlationData}
                        xLabel="Sleep Quality"
                        yLabel="Duration (hours)"
                      />
                    </Card>
                  </motion.div>
                </>
              )}

              {/* Premium Paywall */}
              {isFreeUser && (
                <motion.div variants={slideUpVariants} custom={4} className="mb-8">
                  <Card className="relative">
                    <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center z-10">
                      <div className="bg-white p-6 rounded-lg text-center max-w-md">
                        <h3 className="text-2xl font-bold text-text-primary mb-2">Upgrade to Premium</h3>
                        <p className="text-text-secondary mb-4">
                          Unlock advanced insights, sleep stages analysis, correlation charts, and more.
                        </p>
                        <Button onClick={() => router.push('/pricing')}>
                          View Pricing Plans
                        </Button>
                      </div>
                    </div>
                    <div className="opacity-30">
                      <h3 className="text-lg font-semibold text-text-primary mb-4">Sleep Stages</h3>
                      <div className="h-64 flex items-center justify-center">
                        <p className="text-text-secondary">Premium feature</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Recommendations */}
              <motion.div variants={slideUpVariants} custom={isFreeUser ? 5 : 7}>
                <h2 className="text-2xl font-bold text-text-primary mb-4">Recommendations</h2>
                <div className="space-y-4">
                  {insights.recommendations.map((rec) => (
                    <RecommendationCard key={rec.id} recommendation={rec} />
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

