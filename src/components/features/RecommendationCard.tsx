'use client';

import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Recommendation } from '@/types';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

interface RecommendationCardProps {
  recommendation: Recommendation;
}

export const RecommendationCard = ({ recommendation }: RecommendationCardProps) => {
  const priorityIcons = {
    high: AlertCircle,
    medium: Info,
    low: CheckCircle,
  };

  const priorityStyles = {
    high: {
      iconBg: 'bg-error/10',
      iconColor: 'text-error',
      badgeVariant: 'error' as const,
    },
    medium: {
      iconBg: 'bg-warning/10',
      iconColor: 'text-warning',
      badgeVariant: 'warning' as const,
    },
    low: {
      iconBg: 'bg-success/10',
      iconColor: 'text-success',
      badgeVariant: 'success' as const,
    },
  };

  const Icon = priorityIcons[recommendation.priority];
  const styles = priorityStyles[recommendation.priority];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="hover:shadow-lg transition-shadow">
        <div className="flex items-start gap-4">
          <div className={`p-2 rounded-full ${styles.iconBg}`}>
            <Icon className={`w-5 h-5 ${styles.iconColor}`} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h4 className="text-lg font-semibold text-text-primary">{recommendation.title}</h4>
              <Badge variant={styles.badgeVariant}>
                {recommendation.priority}
              </Badge>
            </div>
            <p className="text-text-secondary">{recommendation.description}</p>
            <p className="text-xs text-text-secondary mt-2">Category: {recommendation.category}</p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

