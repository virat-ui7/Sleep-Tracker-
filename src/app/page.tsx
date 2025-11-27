'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/common/Button';
import Link from 'next/link';
import { slideUpVariants, containerVariants } from '@/lib/animations';
import { TestimonialCard } from '@/components/features/TestimonialCard';
import { dummyTestimonials } from '@/lib/dummyData';

export default function Home() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-white"
    >
      {/* Hero Section */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <motion.div variants={slideUpVariants} custom={0} className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6">
            Sleep Better, Live Better
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Understand your sleep patterns. Optimize your health. Science-backed insights tailored to you.
          </p>
          <Link href="/auth/signup">
            <Button size="lg">Get Started Free</Button>
          </Link>
        </motion.div>

        {/* Value Propositions */}
        <motion.div variants={containerVariants} className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            {
              title: 'Track & Understand',
              desc: 'Log sleep in seconds. Get instant insights into your sleep patterns and quality.',
            },
            {
              title: 'Personalized Tips',
              desc: 'AI-driven recommendations for YOUR sleep based on your unique patterns.',
            },
            {
              title: 'Feel the Difference',
              desc: 'Better sleep = better focus, mood, health. See the impact in days.',
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={slideUpVariants}
              custom={i}
              className="p-6 bg-surface rounded-lg border border-border text-center"
            >
              <h3 className="text-lg font-semibold text-text-primary mb-2">{item.title}</h3>
              <p className="text-text-secondary">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Pricing Preview */}
        <motion.div variants={slideUpVariants} custom={3} className="text-center">
          <Link href="/pricing">
            <Button variant="secondary">View Pricing Plans</Button>
          </Link>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section className="px-6 py-20 bg-surface">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-text-primary text-center mb-12"
          >
            What Our Users Say
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {dummyTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-text-primary text-center mb-12"
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="space-y-4">
            {[
              {
                question: 'How does SleepVital track my sleep?',
                answer: 'You manually log your sleep by entering your bedtime and wake time. Our system calculates your sleep duration and allows you to rate quality and mood. We use this data to generate personalized insights.',
              },
              {
                question: 'Is SleepVital a medical device?',
                answer: 'No, SleepVital is not a medical device. It is a wellness tool designed to help you understand your sleep patterns. Always consult with a healthcare provider for medical sleep concerns.',
              },
              {
                question: 'What data do you collect?',
                answer: 'We collect sleep log data (bedtime, wake time, quality, mood), account information, and preferences. All data is encrypted and stored securely. See our Privacy Policy for details.',
              },
              {
                question: 'Can I use SleepVital for free?',
                answer: 'Yes! SleepVital offers a free tier with basic sleep logging and 7-day history. Premium plans unlock advanced insights, unlimited history, and coaching features.',
              },
              {
                question: 'How do I cancel my subscription?',
                answer: 'You can cancel your subscription at any time from your Settings page. You will continue to have access to premium features until the end of your billing period.',
              },
              {
                question: 'Is my sleep data private?',
                answer: 'Yes, your sleep data is private and secure. We never share your personal information with third parties without your explicit consent. All data is encrypted.',
              },
              {
                question: 'Can I export my sleep data?',
                answer: 'Yes, Premium users can export their sleep data in CSV or JSON format from the Settings page. This allows you to keep a backup or analyze your data elsewhere.',
              },
              {
                question: 'Does SleepVital work offline?',
                answer: 'SleepVital requires an internet connection to sync your data. However, you can log sleep entries while offline, and they will sync when you reconnect.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{faq.question}</h3>
                  <p className="text-text-secondary">{faq.answer}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}

