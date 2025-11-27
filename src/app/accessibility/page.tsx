'use client';

import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Card } from '@/components/common/Card';
import { Check } from 'lucide-react';

export default function AccessibilityPage() {
  const features = [
    'Keyboard navigation throughout the entire application',
    'Clear focus indicators on all interactive elements',
    'Semantic HTML structure with proper heading hierarchy',
    'Alt text on all images and icons',
    'ARIA labels for icon-only buttons',
    'Color contrast ratios meeting WCAG 2.1 AA standards',
    'Screen reader compatible forms and inputs',
    'Responsive design for all device sizes',
    'Touch-friendly targets (44x44px minimum)',
    'Clear error messages and validation feedback',
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-white py-20"
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div variants={slideUpVariants} custom={0}>
          <h1 className="text-4xl font-bold text-text-primary mb-8">Accessibility Statement</h1>
          
          <Card className="prose max-w-none">
            <div className="space-y-6 text-text-secondary">
              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">Our Commitment</h2>
                <p>
                  SleepVital is committed to ensuring digital accessibility for people with disabilities. 
                  We are continually improving the user experience for everyone and applying the relevant 
                  accessibility standards to achieve these goals.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">WCAG 2.1 Compliance</h2>
                <p className="mb-4">
                  We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA 
                  standards. Our efforts include:
                </p>
                <ul className="space-y-2">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">Keyboard Navigation</h2>
                <p>
                  All functionality of SleepVital is available through keyboard navigation. You can 
                  navigate through all interactive elements using the Tab key, activate buttons and 
                  links with Enter or Space, and close modals with the Escape key.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">Screen Reader Support</h2>
                <p>
                  SleepVital is designed to work with screen readers including JAWS, NVDA, and VoiceOver. 
                  All images have descriptive alt text, form inputs have associated labels, and interactive 
                  elements have appropriate ARIA attributes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">Color and Contrast</h2>
                <p>
                  We maintain a minimum color contrast ratio of 4.5:1 for normal text and 3:1 for large 
                  text, meeting WCAG 2.1 AA standards. We do not rely solely on color to convey information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">Ongoing Improvements</h2>
                <p>
                  We regularly review and test our application for accessibility issues. If you encounter 
                  any accessibility barriers, please contact us so we can address them.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">Feedback</h2>
                <p>
                  If you have difficulty accessing any part of SleepVital, please contact us at 
                  accessibility@sleepvital.com. We welcome your feedback and will make every effort 
                  to address your concerns.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text-primary mb-4">Third-Party Content</h2>
                <p>
                  Some content on SleepVital may be provided by third parties. While we strive to ensure 
                  all content is accessible, we may not have full control over third-party content.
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

