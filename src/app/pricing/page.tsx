'use client';

import { motion } from 'framer-motion';
import { containerVariants, slideUpVariants } from '@/lib/animations';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { dummyPricingPlans } from '@/lib/dummyData';
import { Check } from 'lucide-react';
import { Badge } from '@/components/common/Badge';

export default function PricingPage() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-white py-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={slideUpVariants}
          custom={0}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Start tracking your sleep for free, or unlock advanced features with Premium.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-8"
        >
          {dummyPricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              variants={slideUpVariants}
              custom={index + 1}
            >
              <Card
                className={`relative ${plan.popular ? 'border-2 border-primary shadow-lg' : ''}`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    Most Popular
                  </Badge>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-text-primary mb-2">{plan.name}</h3>
                  {plan.customPricing ? (
                    <div className="text-2xl font-bold text-primary">Custom Pricing</div>
                  ) : (
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-4xl font-bold text-primary">${plan.price}</span>
                      <span className="text-text-secondary">/{plan.period}</span>
                    </div>
                  )}
                  {plan.discount && (
                    <Badge variant="success" className="mt-2">
                      {plan.discount}
                    </Badge>
                  )}
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.popular ? 'primary' : plan.customPricing ? 'primary' : 'outline'}
                  className="w-full"
                >
                  {plan.price === 0 ? 'Get Started' : plan.customPricing ? 'Contact Sales' : 'Subscribe'}
                </Button>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

