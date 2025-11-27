'use client';

import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Card } from '@/components/common/Card';
import { BookOpen, Brain, Moon, Activity } from 'lucide-react';

export default function SleepSciencePage() {
  const sleepStages = [
    { name: 'NREM Stage 1', duration: '1-5 minutes', description: 'Light sleep, easy to wake' },
    { name: 'NREM Stage 2', duration: '10-25 minutes', description: 'Body temperature drops, heart rate slows' },
    { name: 'NREM Stage 3', duration: '20-40 minutes', description: 'Deep sleep, difficult to wake, restoration occurs' },
    { name: 'REM', duration: '10-60 minutes', description: 'Rapid eye movement, dreaming, memory consolidation' },
  ];

  const sleepHygieneTips = [
    { icon: Moon, title: 'Consistent Schedule', desc: 'Go to bed and wake up at the same time every day' },
    { icon: Activity, title: 'Regular Exercise', desc: 'Exercise regularly, but not too close to bedtime' },
    { icon: Brain, title: 'Limit Caffeine', desc: 'Avoid caffeine after 2pm' },
    { icon: BookOpen, title: 'Relaxing Routine', desc: 'Create a calming pre-sleep routine' },
    { icon: Moon, title: 'Dark Environment', desc: 'Keep your bedroom dark, cool, and quiet' },
    { icon: Activity, title: 'No Screens', desc: 'Avoid screens 1 hour before bed' },
    { icon: Brain, title: 'Limit Alcohol', desc: 'Avoid alcohol close to bedtime' },
  ];

  const mythsAndFacts = [
    { myth: 'You can "catch up" on sleep', fact: 'Sleep debt accumulates and cannot be fully recovered' },
    { myth: 'Older adults need less sleep', fact: 'Adults need 7-9 hours regardless of age' },
    { myth: 'Snoring is harmless', fact: 'Snoring can indicate sleep apnea, a serious condition' },
    { myth: 'Alcohol helps you sleep', fact: 'Alcohol disrupts REM sleep and reduces sleep quality' },
    { myth: 'Watching TV helps you fall asleep', fact: 'Screen light suppresses melatonin production' },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-white py-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* What is Sleep */}
        <motion.section variants={slideUpVariants} custom={0} className="mb-16">
          <h1 className="text-4xl font-bold text-text-primary mb-6">What is Sleep?</h1>
          <Card>
            <p className="text-lg text-text-secondary leading-relaxed mb-4">
              Sleep is a complex biological process that is essential for physical and mental health. 
              During sleep, your body performs critical functions including tissue repair, memory 
              consolidation, hormone regulation, and immune system strengthening.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Quality sleep is not just about duration—it's about getting the right balance of sleep 
              stages and maintaining consistent sleep-wake cycles aligned with your circadian rhythm.
            </p>
          </Card>
        </motion.section>

        {/* Sleep Stages */}
        <motion.section variants={slideUpVariants} custom={1} className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Understanding Sleep Stages</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {sleepStages.map((stage, index) => (
              <motion.div
                key={index}
                variants={slideUpVariants}
                custom={index + 2}
              >
                <Card>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{stage.name}</h3>
                  <p className="text-primary font-medium mb-2">Duration: {stage.duration}</p>
                  <p className="text-text-secondary">{stage.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Common Sleep Disorders */}
        <motion.section variants={slideUpVariants} custom={6} className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Common Sleep Disorders</h2>
          <div className="space-y-4">
            {[
              {
                name: 'Insomnia',
                description: 'Difficulty falling or staying asleep, affecting 10-30% of adults',
              },
              {
                name: 'Sleep Apnea',
                description: 'Breathing interruptions during sleep, often causing loud snoring and daytime fatigue',
              },
              {
                name: 'Restless Legs Syndrome',
                description: 'Uncomfortable sensations in legs with urge to move, worse at night',
              },
              {
                name: 'Narcolepsy',
                description: 'Excessive daytime sleepiness and sudden sleep attacks',
              },
            ].map((disorder, index) => (
              <motion.div
                key={index}
                variants={slideUpVariants}
                custom={index + 7}
              >
                <Card>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{disorder.name}</h3>
                  <p className="text-text-secondary">{disorder.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Sleep Hygiene Tips */}
        <motion.section variants={slideUpVariants} custom={11} className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Sleep Hygiene Tips</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sleepHygieneTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <motion.div
                  key={index}
                  variants={slideUpVariants}
                  custom={index + 12}
                >
                  <Card>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary mb-1">{tip.title}</h3>
                        <p className="text-sm text-text-secondary">{tip.desc}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Sleep Myths vs Facts */}
        <motion.section variants={slideUpVariants} custom={19} className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Sleep Myths vs Facts</h2>
          <div className="space-y-6">
            {mythsAndFacts.map((item, index) => (
              <motion.div
                key={index}
                variants={slideUpVariants}
                custom={index + 20}
              >
                <Card>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-error mb-2">Myth</h3>
                      <p className="text-text-secondary">{item.myth}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-success mb-2">Fact</h3>
                      <p className="text-text-secondary">{item.fact}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Recent Research */}
        <motion.section variants={slideUpVariants} custom={25} className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Recent Research</h2>
          <Card>
            <p className="text-text-secondary mb-4">
              Sleep science is constantly evolving. Recent research has shown strong connections between 
              sleep quality and cognitive function, immune health, metabolic regulation, and emotional 
              well-being.
            </p>
            <p className="text-text-secondary">
              Studies continue to reveal the importance of consistent sleep schedules, the impact of 
              blue light exposure, and the role of sleep in memory consolidation and learning. SleepVital 
              stays current with the latest research to provide you with evidence-based recommendations.
            </p>
          </Card>
        </motion.section>

        {/* Expert Resources */}
        <motion.section variants={slideUpVariants} custom={26}>
          <h2 className="text-3xl font-bold text-text-primary mb-8">Expert Resources</h2>
          <Card>
            <p className="text-text-secondary mb-4">
              For more in-depth information about sleep science, we recommend consulting:
            </p>
            <ul className="space-y-2 text-text-secondary">
              <li>• American Academy of Sleep Medicine (AASM)</li>
              <li>• National Sleep Foundation</li>
              <li>• Sleep Research Society</li>
              <li>• Journal of Sleep Research</li>
            </ul>
          </Card>
        </motion.section>
      </div>
    </motion.div>
  );
}

