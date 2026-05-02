"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const CookieBottomNote = () => {
    return (
        <section className="max-w-3xl mx-auto px-4 md:px-6 mt-16 md:mt-24 text-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] bg-linear-to-br from-emerald-500 to-teal-600 text-white shadow-2xl shadow-emerald-200/40 relative overflow-hidden"
            >
                <div className="relative z-10">
                    <h3 className="text-2xl md:text-4xl font-bold mb-4 font-heading leading-tight">
                        আরো কিছু জানতে চান?
                    </h3>
                    <p className="text-base md:text-lg opacity-90 mb-8 font-medium leading-relaxed px-2 md:px-0">
                        যদি আপনার আমাদের কুকি পলিসি নিয়ে কোনো সংশয় বা প্রশ্ন
                        থাকে, সরাসরি আমাদের সাথে যোগাযোগ করুন। আপনার গোপনীয়তা
                        আমাদের কাছে অগ্রাধিকার।
                    </p>
                    <Link href="/contact">
                        <button className="bg-white text-emerald-600 hover:text-emerald-700 px-8 md:px-10 py-3 md:py-4 rounded-full text-sm md:text-base font-bold shadow-lg hover:shadow-white/20 transition-all active:scale-95 cursor-pointer w-full md:w-auto">
                            আমাদের সাথে যোগাযোগ করুন
                        </button>
                    </Link>
                </div>
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full -ml-16 -mb-16 blur-2xl pointer-events-none"></div>
            </motion.div>
            <p className="mt-12 text-slate-400 text-xs md:text-sm font-medium">
                শেষ আপডেট: ১ মে, ২০২৬
            </p>
        </section>
    );
};

export default CookieBottomNote;
