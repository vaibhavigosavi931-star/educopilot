'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
    {
        name: 'Free',
        price: '₹0',
        period: '/month',
        description: 'Perfect for getting started with AI-powered learning.',
        features: ['AI Chat (Limited)', 'Learning Roadmaps', 'Progress Tracking', 'Basic Coding Help'],
        buttonLabel: 'Get Started',
        highlighted: false,
        buttonClass: 'bg-slate-900 text-white hover:bg-slate-800',
    },
    {
        name: 'Pro',
        price: '₹299',
        period: '/month',
        description: 'For learners who want deeper support and smarter growth tools.',
        features: [
            'Unlimited AI Chat',
            'Personalized Roadmaps',
            'Resume Review',
            'Mock Interviews',
            'Coding Assistance',
            'Progress Analytics',
        ],
        buttonLabel: 'Start Pro',
        highlighted: true,
        badge: 'Most Popular',
        buttonClass: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-200',
    },
    {
        name: 'Premium',
        price: '₹599',
        period: '/month',
        description: 'Unlock premium mentorship and career-focused AI support.',
        features: [
            'Everything in Pro',
            'Career Mentor',
            'AI Project Generator',
            'Placement Preparation',
            'Priority Support',
        ],
        buttonLabel: 'Go Premium',
        highlighted: false,
        buttonClass: 'bg-slate-900 text-white hover:bg-slate-800',
    },
];

export default function Pricing() {
    return (
        <section className="bg-slate-950 py-20 text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <span className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1 text-sm font-medium text-blue-200">
                        Flexible plans
                    </span>
                    <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                        Choose Your Learning Plan
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-slate-300">
                        Start for free and upgrade whenever you&apos;re ready.
                    </p>
                </motion.div>

                <div className="mt-14 grid gap-6 lg:grid-cols-3">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            whileHover={{ y: -8, scale: 1.01 }}
                            className={`relative rounded-3xl p-[1px] ${plan.highlighted ? 'bg-gradient-to-br from-blue-500 via-cyan-400 to-sky-500' : 'bg-slate-800/70'}`}
                        >
                            <div className={`h-full rounded-[calc(1.5rem-1px)] bg-white p-8 text-slate-900 shadow-xl ${plan.highlighted ? 'ring-1 ring-blue-200' : ''}`}>
                                {plan.highlighted && (
                                    <div className="absolute right-5 top-5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                                        {plan.badge}
                                    </div>
                                )}

                                <div className="pt-4">
                                    <h3 className="text-xl font-semibold">{plan.name}</h3>
                                    <p className="mt-3 text-sm leading-6 text-slate-600">{plan.description}</p>

                                    <div className="mt-6 flex items-baseline gap-1">
                                        <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                                        <span className="text-sm font-medium text-slate-500">{plan.period}</span>
                                    </div>

                                    <ul className="mt-8 space-y-3">
                                        {plan.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-3 text-sm text-slate-700">
                                                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                                    <Check className="h-4 w-4" />
                                                </span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <button
                                        className={`mt-8 w-full rounded-full px-4 py-3 text-sm font-semibold transition-all duration-300 ${plan.buttonClass}`}
                                    >
                                        {plan.buttonLabel}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
