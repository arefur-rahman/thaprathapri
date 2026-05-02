"use client";

import useServices from "@/hooks/useServices";
import { motion } from "framer-motion";
import BottomCTA from "./components/BottomCTA";
import ServiceSection from "./components/ServiceSection";
import WhyChooseUs from "./components/WhyChooseUs";

const ServicesContent = () => {
    const { getServicesByCategory } = useServices();

    const basicServices = getServicesByCategory("basic");
    const standardServices = getServicesByCategory("standard");
    const premiumServices = getServicesByCategory("premium");
    const comboServices = getServicesByCategory("combo");

    return (
        <main className="min-h-screen bg-white">
            {/* Page Hero */}
            <section className="relative py-12 md:py-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-linear-to-b from-rose-50/50 to-transparent blur-3xl -z-10" />

                <div className="container mx-auto px-4 md:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-3xl md:text-7xl font-black text-slate-900 mb-4 font-heading leading-tight">
                            আমাদের{" "}
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-600 to-orange-500">
                                সেবা সমূহ
                            </span>
                        </h1>
                        <p className="text-base md:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto px-2 md:px-0">
                            আমরা জানি আপনার সমস্যাগুলো কতটা যন্ত্রণাদায়ক।
                            আমাদের প্রতিটি সেবা ডিজাইন করা হয়েছে আপনার মানসিক
                            শান্তি ফিরিয়ে আনার জন্য।
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid Section */}
            <section className="py-20 md:py-28 bg-slate-50/50 rounded-3xl md:rounded-[4rem]">
                <div className="container mx-auto px-4 md:px-6 space-y-12 md:space-y-24">
                    <ServiceSection
                        title="বেসিক প্যাকেজ"
                        services={basicServices}
                    />
                    <ServiceSection
                        title="স্ট্যান্ডার্ড প্যাকেজ"
                        services={standardServices}
                    />
                    <ServiceSection
                        title="প্রিমিয়াম প্যাকেজ"
                        services={premiumServices}
                    />
                    <ServiceSection
                        title="প্রিমিয়াম কম্বো প্যাকেজ"
                        services={comboServices}
                    />
                </div>
            </section>

            {/* Trust & Methodology */}
            <WhyChooseUs />

            {/* Final CTA */}
            <BottomCTA />
        </main>
    );
};

export default ServicesContent;
