"use client";

import ProcessSection from "./Components/ProcessSection";
import RentUs from "./Components/RentUs";
import StatusCard from "./Components/StatusCard";

const Hero = () => {
    return (
        <section className="relative overflow-hidden py-5 md:py-10">
            {/* Background decorative elements with more color */}
            <div className="absolute top-0 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 mask-[radial-gradient(closest-side,white,transparent)] sm:top-[-200px]">
                <div className="absolute inset-0 bg-linear-to-tr from-rose-100/40 via-orange-50/40 to-amber-100/40 opacity-60" />
            </div>

            <div className="container px-4 mx-auto text-center">
                <h1 className=" mx-auto mb-6 md:mb-8 text-3xl md:text-5xl font-black tracking-tight text-slate-900 sm:text-7xl font-heading leading-[1.1]">
                    আপনার ব্যক্তিগত সমস্যার{" "}
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-600 via-orange-600 to-amber-600">
                        একমাত্র সমাধান
                    </span>
                </h1>

                <p className="max-w-2xl mx-auto mb-5 md:mb-10 text-base md:text-xl font-medium leading-relaxed text-slate-600">
                    আপনার অতি বিশ্বস্ত বন্ধু কি টাকা ধার নিয়ে ফেরত দিচ্ছে না?
                    আপনার বিএফ/জিএফ কি চিট করে এক্স হয়ে গেছে? চাইলেও রাগ
                    মিটিয়ে উঠতে পারছেন না? আমরাই আছি আপনার হয়ে কাজটা করে দিতে।
                </p>

                <p className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-sm font-medium border rounded-full bg-rose-50 text-rose-600 border-rose-100 select-none animate-bounce">
                    সারাদেশে আমাদের এজেন্টরা সক্রিয় আছে
                </p>

                <RentUs />
                <StatusCard />
                <ProcessSection />
            </div>
        </section>
    );
};

export default Hero;
