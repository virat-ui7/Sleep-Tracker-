'use client';

import { useState, useEffect } from 'react';
import { dummySleepLogs } from '@/lib/dummyData';
import { SleepLog } from '@/types';

export const useSleepData = () => {
  const [sleepLogs, setSleepLogs] = useState<SleepLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSleepLogs = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      setSleepLogs(dummySleepLogs);
      setLoading(false);
    };

    fetchSleepLogs();
  }, []);

  const addSleepLog = (log: Omit<SleepLog, 'id' | 'userId'>) => {
    const newLog: SleepLog = {
      ...log,
      id: `log_${Date.now()}`,
      userId: 'user_1',
    };
    setSleepLogs([newLog, ...sleepLogs]);
    return newLog;
  };

  const updateSleepLog = (id: string, updates: Partial<SleepLog>) => {
    setSleepLogs(
      sleepLogs.map((log) => (log.id === id ? { ...log, ...updates } : log))
    );
  };

  const deleteSleepLog = (id: string) => {
    setSleepLogs(sleepLogs.filter((log) => log.id !== id));
  };

  return {
    sleepLogs,
    loading,
    addSleepLog,
    updateSleepLog,
    deleteSleepLog,
  };
};

