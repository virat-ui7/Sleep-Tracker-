'use client';

import { useState, useEffect } from 'react';
import { dummySleepInsights } from '@/lib/dummyData';
import { SleepInsight } from '@/types';

export const useInsights = () => {
  const [insights, setInsights] = useState<SleepInsight | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      setInsights(dummySleepInsights);
      setLoading(false);
    };

    fetchInsights();
  }, []);

  return {
    insights,
    loading,
  };
};

