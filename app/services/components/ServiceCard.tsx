"use client";

import { convertEn2Bn } from "@/lib/en2bn";
import { ServiceItem } from "@/types/types";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const ServiceCard = ({ service }: { service: ServiceItem }) => {
    return (
        <Link href={`/services/order/${service?.id}`}>
            <motion.div
                whileHover={{ y: -5 }}
                className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-xs hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col h-full"
            >
                {/* Top Accent Line */}
                <div
                    className={`absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r ${service.gradient} rounded-t-3xl`}
                />

                {/* Category Badge */}
                <div className="mb-6">
                    <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 rounded-full border border-slate-100">
                        {service.category}
                    </span>
                </div>

                {/* Title & Description */}
                <div className="flex-1">
                    <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-rose-600 transition-colors">
                        {service.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-8">
                        {service.description}
                    </p>
                </div>

                {/* Pricing & CTA */}
                <div className="pt-6 border-t border-slate-50 flex items-center justify-between mt-auto">
                    <div className="flex flex-col">
                        <span className="text-xs text-slate-400 line-through font-medium">
                            ৳{convertEn2Bn(service.actualPrice)}
                        </span>
                        <span className="text-2xl font-black text-slate-900">
                            ৳{convertEn2Bn(service.discountPrice)}
                        </span>
                    </div>

                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        className={`h-12 px-6 rounded-2xl bg-linear-to-tr ${service.gradient} text-white flex items-center justify-center gap-2 shadow-lg shadow-rose-200/50 cursor-pointer hover:shadow-xl transition-shadow`}
                    >
                        <span className="font-bold text-sm">অর্ডার করুন</span>
                        <ArrowRight size={18} className="shrink-0" />
                    </motion.button>
                </div>
            </motion.div>
        </Link>
    );
};

export default ServiceCard;
