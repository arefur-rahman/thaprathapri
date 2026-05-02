"use client";

import Hero from "./components/Hero";
import AboutCard from "./components/AboutCard";

const AboutContent = () => {
    const services = [
        {
            title: "বন্ধু ধার নিয়ে উধাও?",
            description:
                "ধার নিয়ে এখন গায়েব? ফোন ধরে না, মেসেজ seen করে রেখে দেয়? ঠিক আছে—আমরা তাকে এমনভাবে মনে করিয়ে দেব, যেন টাকা ফেরত দেওয়াটাই তার প্রথম কাজ হয়ে যায়।",
            icon: "💰",
            gradient: "from-amber-500 to-orange-600",
        },
        {
            title: "বিএফ/জিএফ চিট করেছে?",
            description:
                "বিশ্বাস ভেঙে অন্য কারো সাথে সেটেল? কষ্টটা আমরা বুঝি। আপনি শান্ত থাকুন—আমরা গিয়ে পরিস্থিতিটা ‘অস্বস্তিকর’ করে দিয়ে আসব 😄",
            icon: "🔥",
            gradient: "from-rose-500 to-red-700",
        },
        {
            title: "বুলিংয়ের শিকার?",
            description:
                "বন্ধু, আত্মীয়, সহকর্মী—সবাই আপনাকে টার্গেট করছে? এবার পাল্টা ‘রেসপন্স’ দরকার। আমরা গিয়ে মূল হোতাকে বুঝিয়ে আসব—মজা কোথায় থামাতে হয়।",
            icon: "🛡️",
            gradient: "from-blue-600 to-indigo-800",
        },
        {
            title: "কাকা-চাচাদের সাথে জায়গা জমি নিয়ে ঝামেলা?",
            description:
                "পরিবারের ভেতরে জায়গা-জমি নিয়ে অশান্তি? মুরব্বি বলে কিছু বলতে পারছেন না? ঠিক আছে—আমরা গিয়ে পরিস্থিতিটা এমন জায়গায় নিয়ে যাব, যেখানে সবাই সিরিয়াস হতে বাধ্য।",
            icon: "🏠",
            gradient: "from-emerald-500 to-teal-700",
        },
        {
            title: "নির্বাচনে প্রতিপক্ষের সমর্থন বেশি?",
            description:
                "আবেগের ঠ্যালায় নির্বাচনে দাড়িয়ে এখন আপনার নিজের সমর্থন খুঁজে পাচ্ছেন না? প্রতিপক্ষের সামনে টিকতেই পারছেন না? দরকার হলে প্রতিপক্ষকে একেবারে খালাস করে দেওয়ার জন্য আমরা আছি।",
            icon: "🏛️",
            gradient: "from-purple-600 to-violet-800",
        },
        {
            title: "কাউকে কড়া ভাবে সতর্ক করা দরকার?",
            description:
                "নিজে বলতে পারছেন না? সমস্যা নাই—আমরা আপনার হয়ে এমনভাবে কাজ করে দিব, যাতে কথাটা একবারেই মাথা থেকে কলিজায় ঢুকে যায়।",
            icon: "⚠️",
            gradient: "from-orange-600 to-red-600",
        },
    ];

    return (
        <main className="min-h-screen bg-white my-4 md:my-10">
            <Hero />

            {/* Services Grid */}
            <section className="py-16 md:py-24 bg-slate-50/50 rounded-3xl md:rounded-[4rem] my-10 md:my-20">
                <div className="max-w-6xl mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {services.map((service, index) => (
                            <AboutCard key={index} service={service} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Confidentiality Section */}
            <section className="py-10 md:py-20 bg-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="inline-block px-6 py-2 rounded-full bg-rose-50 text-rose-600 text-sm md:text-base font-bold mb-8 animate-pulse border border-rose-100/50">
                        🔒 ১০০% গোপনীয়তা নিশ্চিত
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 font-heading leading-tight">
                        আপনার পরিচয় আমাদের কাছে সুরক্ষিত
                    </h2>
                    <p className="text-base md:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
                        আমরা জানি এই কাজগুলো কতটা সংবেদনশীল। তাই আমাদের প্রতিটি
                        অপারেশন অত্যন্ত সতর্কতার সাথে সম্পন্ন করা হয়। আপনি কে,
                        কোথা থেকে এসেছেন—এই তথ্য আমাদের সিস্টেম থেকেও মুছে ফেলা
                        হয় কাজ শেষ হওয়ার পর।
                    </p>
                </div>
            </section>

            {/* Footer Joke */}
            <div className="py-12 md:py-20 text-center opacity-40 select-none pointer-events-none px-6">
                <p className="text-sm md:text-base text-slate-400 font-medium italic">
                    আমরা সমাজের সেই অবিচ্ছেদ্য অংশ যাদের কেউ দুচক্ষে দেখতে পারে
                    না 🥲
                </p>
            </div>
        </main>
    );
};

export default AboutContent;
