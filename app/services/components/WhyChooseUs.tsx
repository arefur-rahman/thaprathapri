"use client";

import { Ghost, Lock, Zap } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "@/global/SectionHeader";

const WhyChooseUs = () => {
    const features = [
        {
            icon: Lock,
            title: "পূর্ণ গোপনীয়তা",
            description:
                "আপনার নাম-ঠিকানা এবং গোপনীয়তা আমাদের কাছে আমানত। কাজ শেষ হলে সব তথ্য চিরতরে মুছে ফেলা হয়।",
            color: "text-rose-600",
            bg: "bg-rose-50",
        },
        {
            icon: Zap,
            title: "দ্রুত একশন",
            description:
                "অর্ডার করার পর সর্বোচ্চ ২৪ ঘণ্টার মধ্যে আমাদের টিম মাঠে নেমে যায় এবং দ্রুততম সময়ের মধ্যে রেজাল্ট নিশ্চিত করে।",
            color: "text-orange-600",
            bg: "bg-orange-50",
        },
        {
            icon: Ghost,
            title: "অদৃশ্য উপস্থিতি",
            description:
                "আমাদের টিম এমনভাবে কাজ করে যাতে আপনার সাথে কোনো লিঙ্ক খুঁজে পাওয়া না যায়।",
            color: "text-slate-900",
            bg: "bg-slate-100",
        },
    ];

    return (
        <section className="py-12 md:py-24 bg-white">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
                <SectionHeader title="কেন আমরাই?" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mt-8 md:mt-20">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center group"
                        >
                            <div
                                className={`w-14 h-14 md:w-16 md:h-16 ${feature.bg} ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-5 md:mb-6 group-hover:scale-110 transition-transform duration-300`}
                            >
                                <feature.icon className="size-7 md:size-8" />
                            </div>
                            <h3 className="text-lg md:text-2xl font-bold text-slate-900 mb-3 md:mb-4 font-heading">
                                {feature.title}
                            </h3>
                            <p className="text-sm md:text-lg text-slate-500 leading-relaxed font-medium px-4 md:px-0">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
