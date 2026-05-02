"use client";

import { convertEn2Bn } from "@/lib/en2bn";
import { ServiceItem } from "@/types/types";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck } from "lucide-react";

interface ServiceSummaryProps {
    service: ServiceItem;
}

const ServiceSummary = ({ service }: ServiceSummaryProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
        >
            <div className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                <div
                    className={`w-12 md:w-16 h-1 bg-linear-to-r ${service.gradient} rounded-full mb-6 md:mb-8`}
                />
                <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 rounded-full border border-slate-100 mb-4 inline-block">
                    {service.category}
                </span>
                <h1 className="text-2xl md:text-4xl font-black text-slate-900 mb-4 font-heading leading-tight">
                    {service.title}
                </h1>
                <p className="text-sm md:text-lg text-slate-500 leading-relaxed mb-8 font-medium">
                    {service.description}
                </p>

                <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-400 font-bold mb-1">
                            মোট পেমেন্ট
                        </p>
                        <span className="text-3xl md:text-4xl font-black text-slate-900">
                            ৳{convertEn2Bn(service.discountPrice)}
                        </span>
                    </div>
                    <div className="bg-emerald-50 text-emerald-600 px-3 md:px-4 py-2 rounded-xl md:rounded-2xl font-bold text-xs md:text-sm flex items-center shrink-0">
                        <CheckCircle2 size={16} className="mr-2" />
                        ইন-স্টক
                    </div>
                </div>
            </div>

            <div className="bg-slate-900 p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] text-white">
                <h3 className="text-lg md:text-xl font-bold mb-6 flex items-center font-heading">
                    <ShieldCheck className="mr-3 text-rose-400" />
                    আমাদের প্রতিশ্রুতি
                </h3>
                <ul className="space-y-4 text-sm md:text-base text-slate-400 font-medium">
                    <li className="flex items-start italic">
                        <span className="mr-3 text-rose-400">•</span>
                        ১০০% গোপনীয়তা নিশ্চিত করা হবে।
                    </li>
                    <li className="flex items-start italic">
                        <span className="mr-3 text-rose-400">•</span>
                        কাজ শেষে সকল তথ্য মুছে ফেলা হবে।
                    </li>
                    <li className="flex items-start italic">
                        <span className="mr-3 text-rose-400">•</span>
                        ২৪ ঘণ্টার মধ্যে একশন শুরু হবে।
                    </li>
                </ul>
            </div>
        </motion.div>
    );
};

export default ServiceSummary;
