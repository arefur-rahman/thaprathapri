"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { convertEn2Bn } from "@/lib/en2bn";

const Newsletter = () => {
    const [email, setEmail] = useState("");
    const [subscriberCount, setSubscriberCount] = useState(10000);

    useEffect(() => {
        // Using requestAnimationFrame avoids the "synchronous setState in effect" warning
        // while still ensuring the random count is generated only on the client.
        const frame = requestAnimationFrame(() => {
            setSubscriberCount(Math.round(Math.random() * 50000));
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            toast.error("দয়া করে একটি সঠিক ইমেইল দিন 🫠");
            return;
        }
        toast.success(
            "সাবস্ক্রাইব সফল হয়েছে! এখন থেকে সব আপডেট পাবেন 👊(dummy)",
        );
        setEmail("");
    };

    return (
        <section className="pt-12 pb-20 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-linear-to-r from-rose-500/10 via-orange-500/10 to-amber-500/10 blur-[120px] -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-5xl mx-auto px-4 md:px-6"
            >
                <div className="relative bg-white/80 backdrop-blur-xl border border-white/50 rounded-[2rem] md:rounded-[3rem] p-8 md:p-20 text-center shadow-2xl shadow-rose-200/20">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-linear-to-tr from-rose-500 to-orange-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-rose-200 animate-bounce">
                        <Sparkles size={24} />
                    </div>

                    <h2 className="text-2xl md:text-5xl font-black text-slate-900 mb-6 font-heading leading-tight px-2 md:px-0">
                        নিয়মিত আমাদের আপডেট পেতে{" "}
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-600 to-orange-600">
                            সাবস্ক্রাইব করুন
                        </span>
                    </h2>
                    <p className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed px-4 md:px-0">
                        আমরা যখনই নতুন কোনও সার্ভিস নিয়ে আসব বা নতুন কোনও
                        আইডিয়া নিয়ে আসবো, তখনই আপনাদের জানিয়ে দিবো। কোনো
                        স্প্যাম করবো না, কথা দিলাম!
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="relative max-w-xl mx-auto group px-2 md:px-0"
                    >
                        <div className="absolute inset-0 bg-linear-to-r from-rose-500 to-orange-500 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                        <div className="relative flex flex-col md:flex-row gap-3 md:gap-4">
                            <div className="relative flex-1">
                                <Mail
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    size={20}
                                />
                                <input
                                    type="email"
                                    placeholder="আপনার ইমেইল অ্যাড্রেস..."
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full h-12 md:h-14 pl-12 pr-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all text-slate-700 text-sm md:text-base"
                                />
                            </div>
                            <Button
                                type="submit"
                                size="lg"
                                className="h-12 md:h-14 px-8 rounded-2xl bg-slate-900 hover:bg-black text-white font-bold group cursor-pointer text-sm md:text-base"
                            >
                                সাবস্ক্রাইব
                                <Send
                                    size={18}
                                    className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                                />
                            </Button>
                        </div>
                    </form>

                    <p className="mt-8 text-xs md:text-sm text-slate-400 font-medium italic px-4">
                        * ইতিপূর্বে {convertEn2Bn(subscriberCount)} মানুষ
                        সাবস্ক্রাইব করেছেন। আপনিও কি পিছিয়ে থাকবেন?
                    </p>
                </div>
            </motion.div>
        </section>
    );
};

export default Newsletter;
