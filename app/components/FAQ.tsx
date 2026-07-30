'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

const faqs = [
    {
        question: 'Is EduCopilot free?',
        answer:
            'Yes. EduCopilot offers a free plan with essential learning features, and premium plans for advanced AI tools.',
    },
    {
        question: 'Which students can use EduCopilot?',
        answer:
            'Engineering students from all branches can use EduCopilot for learning, coding practice, projects, and placement preparation.',
    },
    {
        question: 'Does EduCopilot generate learning roadmaps?',
        answer:
            'Yes. It creates personalized learning roadmaps based on your goals and skill level.',
    },
    {
        question: 'Can the AI help with coding?',
        answer:
            'Yes. EduCopilot explains code, fixes bugs, solves DSA questions, and helps build projects.',
    },
    {
        question: 'Does it help with placements?',
        answer:
            'Yes. EduCopilot includes interview preparation, resume guidance, aptitude practice, and project recommendations.',
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="bg-gradient-to-b from-slate-50 to-white py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
                        Frequently asked questions
                    </span>
                    <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-slate-600">
                        Everything you need to know before getting started with EduCopilot.
                    </p>
                </motion.div>

                <div className="mt-12 space-y-4">
                    {faqs.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <motion.div
                                key={item.question}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.35, delay: index * 0.05 }}
                                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="flex w-full items-center justify-between px-6 py-5 text-left"
                                >
                                    <span className="text-lg font-semibold text-slate-900">{item.question}</span>
                                    <span className="ml-4 flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                        {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                                            className="overflow-hidden"
                                        >
                                            <div className="border-t border-slate-100 px-6 py-4 text-sm leading-7 text-slate-600">
                                                {item.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
