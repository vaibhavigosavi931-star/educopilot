"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white"
        >
            <div className="w-full max-w-6xl mx-4 bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
                {/* Left Side */}
                <div className="hidden md:flex flex-col p-12 gap-6 bg-gradient-to-b from-sky-600 to-cyan-500 text-white">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded flex items-center justify-center font-bold">EC</div>
                        <div className="text-lg font-semibold">EduCopilot</div>
                    </div>

                    <div className="mt-6">
                        <h1 className="text-4xl font-extrabold leading-tight">Welcome to EduCopilot</h1>
                        <p className="mt-3 text-sky-100/90 max-w-xs">An intelligent assistant to boost learning outcomes and simplify course workflows.</p>
                    </div>

                    <div className="flex-1 flex items-end">
                        <div className="w-full h-48 bg-white/10 rounded-lg flex items-center justify-center">
                            <div className="text-white/80">Illustration Placeholder</div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Card */}
                <div className="p-8 md:p-12 flex items-center justify-center">
                    <div className="w-full max-w-md">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-lg flex items-center justify-center font-bold">EC</div>
                            <div>
                                <h2 className="text-2xl font-semibold">Welcome Back</h2>
                                <p className="text-sm text-slate-500">Sign in to continue to your dashboard</p>
                            </div>
                        </div>

                        <form className="space-y-4">
                            <label className="block">
                                <span className="text-sm text-slate-600 flex items-center gap-2"><Mail className="w-4 h-4" /> Email</span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                                    placeholder="you@school.edu"
                                />
                            </label>

                            <label className="block relative">
                                <span className="text-sm text-slate-600 flex items-center gap-2"><Lock className="w-4 h-4" /> Password</span>
                                <div className="mt-2 relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((s) => !s)}
                                        className="absolute right-2 top-2 text-slate-500"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </label>

                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 text-slate-600">
                                    <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 rounded border-slate-300" />
                                    Remember me
                                </label>

                                <a href="#" className="text-cyan-600 hover:underline">Forgot password?</a>
                            </div>

                            <div>
                                <button type="button" className="w-full bg-sky-600 hover:bg-sky-700 text-white py-2 rounded-lg shadow-sm">Login</button>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="flex-1 h-px bg-slate-200" />
                                <div className="text-sm text-slate-400">OR</div>
                                <div className="flex-1 h-px bg-slate-200" />
                            </div>

                            <div>
                                <button type="button" className="w-full border border-slate-200 rounded-lg py-2 flex items-center justify-center gap-3 hover:bg-slate-50">
                                    <svg width="18" height="18" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg" className="inline-block">
                                        <path d="M533.5 278.4c0-18.5-1.6-36.3-4.7-53.6H272v101.6h146.9c-6.3 34.1-25.1 62.9-53.6 82.1v68.2h86.5c50.6-46.6 80.7-115.5 80.7-198.3z" fill="#4285f4" />
                                        <path d="M272 544.3c72.6 0 133.6-24 178.2-65.1l-86.5-68.2c-24 16.2-54.6 25.8-91.7 25.8-70.4 0-130-47.5-151.3-111.3H33.6v69.8C77.9 488.6 168.4 544.3 272 544.3z" fill="#34a853" />
                                        <path d="M120.7 323.5c-10.6-31.7-10.6-65.8 0-97.5V156.2H33.6c-39.9 78.1-39.9 171 0 249.1l87.1-81.8z" fill="#fbbc04" />
                                        <path d="M272 107.7c38.8 0 73.7 13.3 101.2 39l75.9-75.9C405.5 24.4 344.5 0 272 0 168.4 0 77.9 55.7 33.6 156.2l87.1 69.9C142 155.2 201.6 107.7 272 107.7z" fill="#ea4335" />
                                    </svg>
                                    Continue with Google
                                </button>
                            </div>

                            <p className="text-center text-sm text-slate-500">Don&apos;t have an account? <a href="#" className="text-cyan-600 hover:underline">Register</a></p>
                        </form>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
