"use client";

import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

const BottomCTA = () => {
    return (
        <section className="pb-20 md:pb-32 px-4 md:px-6">
            <div className="max-w-5xl mx-auto bg-linear-to-tr from-slate-900 to-slate-800 rounded-[2.5rem] md:rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-3xl -translate-y-1/2 translate-x-1/2" />

                <h2 className="text-2xl md:text-5xl font-black text-white mb-6 md:mb-8 font-heading leading-tight px-2 md:px-0">
                    অর্ডার করুন
                    <span className="text-rose-400"> এখনই!</span>
                </h2>

                <Link href="/contact" className="inline-block w-full md:w-auto">
                    <Button
                        size="lg"
                        className="h-12 md:h-14 px-8 md:px-10 rounded-xl md:rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-base md:text-lg group cursor-pointer w-full md:w-auto"
                    >
                        অ্যাপয়েনমেন্ট কনফার্ম করুন
                        <ShieldCheck
                            className="ml-2 group-hover:scale-110 transition-transform"
                            size={20}
                        />
                    </Button>
                </Link>
            </div>
        </section>
    );
};

export default BottomCTA;
