'use client';

import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Card } from '@/components/common/Card';

export default function GDPRPage() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-white py-20"
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div variants={slideUpVariants} custom={0}>
          <h1 className="text-4xl font-bold text-text-primary mb-8">GDPR Compliance</h1>
          
          <Card className="prose max-w-none">
            <div className="space-y-6 text-text-secondary">
              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">Your Data Rights Under GDPR</h2>
                <p className="mb-4">
                  As a user located in the European Economic Area (EEA), you have specific rights regarding 
                  your personal data under the General Data Protection Regulation (GDPR):
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">1. Right to Access</h2>
                <p>
                  You have the right to request copies of your personal data. You can access most of your 
                  data directly through your account settings, or request a complete export of your data.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">2. Right to Rectification</h2>
                <p>
                  You have the right to request that we correct any information you believe is inaccurate 
                  or complete information you believe is incomplete. You can update most information directly 
                  in your account settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">3. Right to Erasure</h2>
                <p>
                  You have the right to request that we erase your personal data, under certain conditions. 
                  You can delete your account and all associated data through your account settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">4. Right to Restrict Processing</h2>
                <p>
                  You have the right to request that we restrict the processing of your personal data, 
                  under certain conditions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">5. Right to Data Portability</h2>
                <p>
                  You have the right to request that we transfer the data that we have collected to another 
                  organization, or directly to you, under certain conditions. You can export your data 
                  in JSON or CSV format through your account settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">6. Right to Object</h2>
                <p>
                  You have the right to object to our processing of your personal data, under certain conditions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">7. Data Processing Legal Basis</h2>
                <p className="mb-2">We process your personal data based on:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Consent:</strong> You have given clear consent for us to process your data</li>
                  <li><strong>Contract:</strong> Processing is necessary for the performance of our service</li>
                  <li><strong>Legitimate Interest:</strong> Processing is necessary for our legitimate business interests</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">8. Data Retention</h2>
                <p>
                  We retain your personal data only for as long as necessary to provide our services and 
                  fulfill the purposes outlined in this policy. When you delete your account, we will 
                  delete or anonymize your personal data within 30 days, except where we are required 
                  to retain it for legal purposes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">9. Exercising Your Rights</h2>
                <p>
                  To exercise any of these rights, please contact us at gdpr@sleepvital.com. We will 
                  respond to your request within one month. We may ask you to verify your identity 
                  before processing your request.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">10. Data Protection Officer</h2>
                <p>
                  If you have concerns about how we handle your personal data, you can contact our 
                  Data Protection Officer at dpo@sleepvital.com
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

