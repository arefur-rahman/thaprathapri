"use client";

import { convertEn2Bn } from "@/lib/en2bn";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ProcessStepProps {
    step: {
        icon: LucideIcon;
        title: string;
        description: string;
        color: string;
        bg: string;
    };
    index: number;
}

const ProcessStep = ({ step, index }: ProcessStepProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={cn(
                "relative flex items-center",
                index % 2 === 1
                    ? "flex-row-reverse md:flex-row md:justify-end"
                    : "flex-row md:flex-row md:justify-start",
            )}
        >
            {/* Connecting Point on the Beam */}
            <div className="absolute left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-white border-2 border-slate-900 z-10 hidden md:flex items-center justify-center font-black text-[10px]">
                {convertEn2Bn(index + 1)}
            </div>

            <div
                className={cn(
                    "w-full md:w-[45%] flex items-center gap-4 md:gap-0",
                    index % 2 === 1
                        ? "flex-row-reverse text-right md:flex-col md:items-start md:text-left"
                        : "flex-row text-left md:flex-col md:items-end md:text-right",
                )}
            >
                <div
                    className={cn(
                        "relative shrink-0 w-24 h-24 md:w-48 md:h-48 rounded-2xl md:rounded-[2.5rem] flex items-center justify-center shadow-lg shadow-slate-100 group transition-transform duration-500 hover:rotate-6 mb-0 md:mb-6",
                        step.bg,
                        step.color,
                    )}
                >
                    <step.icon
                        size={32}
                        className="md:size-24 transition-transform duration-500 group-hover:scale-110"
                    />
                </div>
                <div className="flex-1 md:flex-none">
                    <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1 md:mb-4 font-heading leading-tight">
                        {step.title}
                    </h3>
                    <p className="text-sm md:text-lg text-slate-500 leading-relaxed">
                        {step.description}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default ProcessStep;
