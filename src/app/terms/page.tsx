'use client';

import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Card } from '@/components/common/Card';

export default function TermsPage() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-white py-20"
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div variants={slideUpVariants} custom={0}>
          <h1 className="text-4xl font-bold text-text-primary mb-8">Terms of Service</h1>
          
          <Card className="prose max-w-none">
            <div className="space-y-6 text-text-secondary">
              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using SleepVital, you accept and agree to be bound by the terms and 
                  provision of this agreement. If you do not agree to abide by the above, please do 
                  not use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">2. Use License</h2>
                <p>
                  Permission is granted to temporarily use SleepVital for personal, non-commercial 
                  transitory viewing only. This is the grant of a license, not a transfer of title, 
                  and under this license you may not:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose</li>
                  <li>Attempt to decompile or reverse engineer any software</li>
                  <li>Remove any copyright or other proprietary notations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">3. User Accounts</h2>
                <p>
                  You are responsible for maintaining the confidentiality of your account and password. 
                  You agree to accept responsibility for all activities that occur under your account.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">4. Subscription and Billing</h2>
                <p>
                  Premium subscriptions are billed in advance on a monthly or annual basis. All fees are 
                  non-refundable except as required by law. You may cancel your subscription at any time, 
                  and you will continue to have access to premium features until the end of your billing period.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">5. Medical Disclaimer</h2>
                <p>
                  SleepVital is not a medical device and does not provide medical advice, diagnosis, or 
                  treatment. The information provided is for educational purposes only and should not 
                  be used as a substitute for professional medical advice. Always seek the advice of 
                  your physician or other qualified health provider with any questions you may have 
                  regarding a medical condition.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">6. Limitation of Liability</h2>
                <p>
                  In no event shall SleepVital or its suppliers be liable for any damages arising out 
                  of the use or inability to use the materials on SleepVital, even if SleepVital or a 
                  SleepVital authorized representative has been notified orally or in writing of the 
                  possibility of such damage.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">7. Changes to Terms</h2>
                <p>
                  SleepVital may revise these terms of service at any time without notice. By using this 
                  website you are agreeing to be bound by the then current version of these terms of service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">8. Contact Information</h2>
                <p>
                  If you have any questions about these Terms of Service, please contact us at 
                  support@sleepvital.com
                </p>
              </section>

              <p className="text-sm text-text-secondary mt-8">
                Last updated: November 27, 2025
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

