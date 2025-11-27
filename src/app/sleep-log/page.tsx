'use client';

import { SleepLogForm } from '@/components/features/SleepLogForm';
import { useSleepData } from '@/hooks/useSleepData';
import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Sidebar } from '@/components/layout/Sidebar';
import { useRouter } from 'next/navigation';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { Menu, Edit, Trash2 } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useState } from 'react';
import { Modal } from '@/components/common/Modal';

export default function SleepLogPage() {
  const { addSleepLog, sleepLogs, updateSleepLog, deleteSleepLog } = useSleepData();
  const router = useRouter();
  const { mobileMenuOpen, openMenu, closeMenu } = useMobileMenu();
  const [editingLog, setEditingLog] = useState<any>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleSubmit = (data: any) => {
    if (editingLog) {
      updateSleepLog(editingLog.id, data);
      setEditingLog(null);
    } else {
      addSleepLog(data);
      router.push('/dashboard');
    }
  };

  const handleEdit = (log: any) => {
    setEditingLog(log);
  };

  const handleDelete = (id: string) => {
    deleteSleepLog(id);
    setDeleteConfirm(null);
  };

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
          <h1 className="text-xl font-bold text-text-primary">Log Sleep</h1>
          <div className="w-6" />
        </div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="p-6 max-w-4xl mx-auto"
        >
          <motion.h1
            variants={slideUpVariants}
            custom={0}
            className="hidden md:block text-3xl font-bold text-text-primary mb-8"
          >
            Log Your Sleep
          </motion.h1>

          <motion.div variants={slideUpVariants} custom={1} className="mb-8">
            <SleepLogForm 
              onSubmit={handleSubmit} 
              initialData={editingLog ? {
                date: editingLog.date,
                bedtime: editingLog.bedtime,
                wakeTime: editingLog.wakeTime,
                quality: editingLog.quality,
                mood: editingLog.mood,
                notes: editingLog.notes,
                tags: editingLog.tags,
              } : undefined}
            />
            {editingLog && (
              <div className="mt-4 flex gap-4">
                <Button variant="outline" onClick={() => setEditingLog(null)}>
                  Cancel
                </Button>
              </div>
            )}
          </motion.div>

          {/* Recent Entries */}
          <motion.div variants={slideUpVariants} custom={2}>
            <h2 className="text-2xl font-bold text-text-primary mb-4">Recent Entries</h2>
            {sleepLogs.length === 0 ? (
              <Card>
                <div className="text-center py-8">
                  <p className="text-text-secondary">No sleep logs yet.</p>
                </div>
              </Card>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Date</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Duration</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Quality</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Mood</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Notes</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sleepLogs.slice(0, 30).map((log) => (
                      <tr key={log.id} className="border-b border-border hover:bg-surface">
                        <td className="py-3 px-4 text-sm text-text-primary">{log.date}</td>
                        <td className="py-3 px-4 text-sm text-text-secondary">{log.duration}h</td>
                        <td className="py-3 px-4 text-sm text-text-secondary">{log.quality}/10</td>
                        <td className="py-3 px-4 text-sm text-text-secondary capitalize">{log.mood}</td>
                        <td className="py-3 px-4 text-sm text-text-secondary max-w-xs truncate">{log.notes || '-'}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(log)}
                              className="p-1 text-primary hover:bg-primary/10 rounded"
                              aria-label="Edit log"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(log.id)}
                              className="p-1 text-error hover:bg-error/10 rounded"
                              aria-label="Delete log"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        open={!!deleteConfirm}
        onOpenChange={(open) => !open && setDeleteConfirm(null)}
        title="Delete Sleep Log"
      >
        <p className="text-text-secondary mb-4">
          Are you sure you want to delete this sleep log? This action cannot be undone.
        </p>
        <div className="flex gap-4">
          <Button
            variant="outline"
            onClick={() => setDeleteConfirm(null)}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            className="flex-1 bg-error hover:bg-error/90"
          >
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}

