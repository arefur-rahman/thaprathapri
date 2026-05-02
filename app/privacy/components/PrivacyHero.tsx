"use client";

import { motion } from "framer-motion";

const PrivacyHero = () => {
    return (
        <section className="relative mt-6 py-16 md:py-32 overflow-hidden bg-slate-950 rounded-3xl md:rounded-[3rem] mb-12">
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-rose-50 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-indigo-500 rounded-full blur-[120px] animate-pulse delay-700"></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-4 md:px-6 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tight font-heading leading-tight"
                >
                    গোপনীয়তা{" "}
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-400 to-amber-400">
                        নীতি
                    </span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-base md:text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed px-2 md:px-0"
                >
                    আপনার বিশ্বাস এবং নিরাপত্তা আমাদের কাছে সবচেয়ে দামী। জানুন
                    কীভাবে আমরা আপনার তথ্য সুরক্ষিত রাখি।
                </motion.p>
            </div>
        </section>
    );
};

export default PrivacyHero;
