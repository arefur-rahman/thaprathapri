"use client";

import { PrivacyCardProps } from "@/types/types";
import { motion } from "framer-motion";

const PrivacyCard = ({ section, index }: PrivacyCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-100 md:border-slate-200/60 shadow-xs hover:shadow-xl transition-all duration-300 group"
        >
            <div
                className={`${section.bgColor} ${section.color} w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-5 md:mb-6 group-hover:scale-110 transition-transform duration-300`}
            >
                <section.icon className="size-6 md:size-8" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 md:mb-4 font-heading">
                {section.title}
            </h2>
            <p className="text-sm md:text-base text-slate-500 md:text-slate-600 leading-relaxed font-medium">
                {section.content}
            </p>
        </motion.div>
    );
};

export default PrivacyCard;
