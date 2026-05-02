"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Home, MoveLeft } from "lucide-react";
import Link from "next/link";

const NotFound = () => {
    return (
        <div className="min-h-[80vh] flex items-center justify-center relative overflow-hidden px-6">
            {/* Background Gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-linear-to-r from-rose-500/10 via-orange-500/10 to-amber-500/10 blur-[120px] -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-2xl"
            >
                {/* 404 Text with Animation */}
                <div className="relative inline-block mb-8">
                    <motion.span
                        animate={{ y: [0, -20, 0] }}
                        transition={{
                            repeat: Infinity,
                            duration: 4,
                            ease: "easeInOut",
                        }}
                        className="text-9xl md:text-[12rem] font-black text-transparent bg-clip-text bg-linear-to-b from-slate-900 to-slate-700 select-none opacity-10"
                    >
                        ৪০৪
                    </motion.span>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 20,
                                delay: 0.2,
                            }}
                            className="relative"
                        >
                            <span className="text-8xl md:text-9xl drop-shadow-2xl">
                                👊
                            </span>
                            <motion.span
                                animate={{ rotate: [0, 15, -15, 0] }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 2,
                                    delay: 0.5,
                                }}
                                className="absolute -top-4 -right-4 text-4xl"
                            >
                                ✨
                            </motion.span>
                        </motion.div>
                    </div>
                </div>

                <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                    উফ! এই পাতাটি <br />
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-600 to-orange-500">
                        খুঁজে পাওয়া যায়নি
                    </span>
                </h1>

                <p className="text-lg text-slate-500 mb-12 max-w-md mx-auto leading-relaxed">
                    মনে হচ্ছে আপনি ভুল রাস্তায় চলে এসেছেন। চিন্তার কিছু নেই,
                    আমরা আপনাকে সঠিক জায়গায় ফিরিয়ে নিয়ে যাবো।
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/">
                        <Button
                            size="lg"
                            className="h-14 px-8 rounded-2xl bg-slate-900 hover:bg-black text-white font-bold group cursor-pointer"
                        >
                            <Home
                                className="mr-2 group-hover:-translate-y-1 transition-transform"
                                size={18}
                            />
                            হোম পেজে ফিরে যান
                        </Button>
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center text-slate-600 hover:text-rose-600 font-bold transition-colors py-2 px-4 cursor-pointer"
                    >
                        <MoveLeft className="mr-2" size={18} />
                        আগের পাতায় ফিরুন
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default NotFound;
