'use client';

import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Card } from '@/components/common/Card';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Sleep Medicine Specialist',
      bio: 'Board-certified sleep physician with 15+ years of experience in sleep disorders and circadian rhythms.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    },
    {
      name: 'Michael Rodriguez',
      role: 'Lead Data Scientist',
      bio: 'Expert in sleep pattern analysis and machine learning, with a focus on personalized health insights.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    },
    {
      name: 'Emily Watson',
      role: 'Product Designer',
      bio: 'Passionate about creating intuitive health technology that empowers users to improve their sleep.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-white py-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Mission Statement */}
        <motion.section variants={slideUpVariants} custom={0} className="mb-16">
          <h1 className="text-4xl font-bold text-text-primary mb-6">Our Mission</h1>
          <p className="text-lg text-text-secondary leading-relaxed">
            At SleepVital, we believe that quality sleep is the foundation of a healthy, productive life. 
            Our mission is to empower individuals to understand, track, and optimize their sleep through 
            science-backed insights and personalized recommendations. We're committed to making sleep 
            tracking accessible, actionable, and transformative for everyone.
          </p>
        </motion.section>

        {/* Vision Statement */}
        <motion.section variants={slideUpVariants} custom={1} className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Our Vision</h2>
          <p className="text-lg text-text-secondary leading-relaxed">
            We envision a world where everyone has the tools and knowledge to achieve optimal sleep health. 
            By combining cutting-edge technology with evidence-based sleep science, we aim to help millions 
            of people improve their sleep quality, enhance their daily performance, and live healthier, 
            more fulfilling lives.
          </p>
        </motion.section>

        {/* Team Section */}
        <motion.section variants={slideUpVariants} custom={2} className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={slideUpVariants}
                custom={index + 3}
              >
                <Card className="text-center">
                  <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-text-secondary text-sm">{member.bio}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Company Story */}
        <motion.section variants={slideUpVariants} custom={5} className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Our Story</h2>
          <div className="space-y-4 text-text-secondary">
            <p>
              SleepVital was founded in 2024 with a simple observation: while sleep tracking technology 
              existed, most tools were either too complex or too simplistic to provide real value to users.
            </p>
            <p>
              Our team of sleep medicine specialists, data scientists, and product designers came together 
              to create a platform that bridges the gap between scientific research and practical, 
              actionable insights. We combine the latest findings in sleep science with intuitive design 
              and powerful analytics.
            </p>
            <p>
              Today, SleepVital helps thousands of users understand their sleep patterns, identify 
              improvement opportunities, and make data-driven decisions to optimize their rest.
            </p>
          </div>
        </motion.section>

        {/* Credentials */}
        <motion.section variants={slideUpVariants} custom={6} className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Credentials & Research</h2>
          <Card>
            <ul className="space-y-3 text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Developed in collaboration with certified sleep medicine specialists</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Based on peer-reviewed sleep research and clinical guidelines</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>HIPAA-compliant data handling and privacy protection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Regularly updated with latest sleep science findings</span>
              </li>
            </ul>
          </Card>
        </motion.section>

        {/* Privacy & Safety */}
        <motion.section variants={slideUpVariants} custom={7}>
          <h2 className="text-3xl font-bold text-text-primary mb-6">Privacy & Safety</h2>
          <Card>
            <p className="text-text-secondary mb-4">
              Your privacy and data security are our top priorities. We use industry-standard encryption 
              to protect your personal information and sleep data. All data is stored securely and 
              never shared with third parties without your explicit consent.
            </p>
            <p className="text-text-secondary">
              SleepVital is designed to complement, not replace, professional medical advice. If you 
              have concerns about your sleep health, please consult with a qualified healthcare provider.
            </p>
          </Card>
        </motion.section>
      </div>
    </motion.div>
  );
}

