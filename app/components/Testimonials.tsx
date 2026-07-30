"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        name: "Rahul Sharma",
        college: "IIT Delhi",
        review:
            "EduCopilot helped me understand DSA and prepare for interviews. The AI explanations are incredibly useful.",
    },
    {
        name: "Priya Patel",
        college: "NIT Surat",
        review:
            "The personalised roadmap kept me focused. I completed my web development journey much faster.",
    },
    {
        name: "Aman Verma",
        college: "VIT Vellore",
        review:
            "The AI Chat is like having a personal mentor available 24/7.",
    },
];

function initials(name: string) {
    return name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

export default function Testimonials() {
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-sm font-medium text-cyan-700">
                        Student success stories
                    </span>
                    <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Loved by Engineering Students
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-slate-600">
                        Thousands of students are learning smarter and preparing for placements with EduCopilot.
                    </p>
                </div>

                <div className="mt-14 grid gap-6 lg:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <motion.article
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8, scale: 1.01 }}
                            className="group rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-cyan-50/70 p-6 shadow-[0_10px_40px_-15px_rgba(2,132,199,0.25)]"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-lg font-semibold text-white shadow-md">
                                        {initials(testimonial.name)}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-slate-900">{testimonial.name}</h3>
                                        <p className="text-sm text-slate-600">{testimonial.college}</p>
                                    </div>
                                </div>
                                <div className="rounded-full bg-cyan-100 p-2 text-cyan-600">
                                    <Quote className="h-5 w-5" />
                                </div>
                            </div>

                            <div className="mt-4 flex gap-1 text-amber-400">
                                {Array.from({ length: 5 }).map((_, starIndex) => (
                                    <Star key={starIndex} className="h-4 w-4 fill-current" />
                                ))}
                            </div>

                            <p className="mt-5 text-sm leading-7 text-slate-700">“{testimonial.review}”</p>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
