"use client";

import { Bell, EyeOff, Lock, Shield, Trash2, UserCheck } from "lucide-react";
import BottomNote from "./components/BottomNote";
import PrivacyCard from "./components/PrivacyCard";
import PrivacyHero from "./components/PrivacyHero";

const sections = [
    {
        title: "সূচনা",
        icon: Shield,
        content:
            "থাপড়াথাপড়ি-তে আপনার গোপনীয়তা আমাদের কাছে সবচেয়ে গুরুত্বপূর্ণ। এই নীতিমালায় আমরা ব্যাখ্যা করেছি আমরা কীভাবে আপনার ব্যক্তিগত তথ্য সংগ্রহ, ব্যবহার এবং সুরক্ষিত করি। আমাদের পরিষেবা ব্যবহার করার মাধ্যমে আপনি এই নীতির সাথে একমত পোষণ করছেন।",
        color: "text-blue-500",
        bgColor: "bg-blue-50",
    },
    {
        title: "তথ্য সংগ্রহ",
        icon: UserCheck,
        content:
            "আমরা শুধুমাত্র সেই তথ্যগুলোই সংগ্রহ করি যা আমাদের অপারেশন পরিচালনার জন্য অপরিহার্য। এর মধ্যে রয়েছে আপনার নাম (ছদ্মনাম হতে পারে), যোগাযোগের মাধ্যম এবং আপনার 'টার্গেট' সম্পর্কিত তথ্য। আমরা কোনো প্রকার অপ্রাসঙ্গিক তথ্য সংগ্রহ করি না।",
        color: "text-emerald-500",
        bgColor: "bg-emerald-50",
    },
    {
        title: "তথ্যের ব্যবহার",
        icon: Lock,
        content:
            "আপনার প্রদানকৃত তথ্য শুধুমাত্র আমাদের এজেন্টদের সাথে কাজের সমন্বয় করতে ব্যবহৃত হয়। আমরা আপনার পরিচয় কোনো তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করি না। আপনার নাম এবং কাজের উদ্দেশ্য আমাদের ডাটাবেসে এনক্রিপ্টেড অবস্থায় থাকে।",
        color: "text-rose-500",
        bgColor: "bg-rose-50",
    },
    {
        title: "অপারেশনাল ডিলিটশন",
        icon: Trash2,
        content:
            "কাজটি সফলভাবে সম্পন্ন হওয়ার সাথে সাথেই আমাদের সিস্টেম থেকে আপনার এবং আপনার টার্গেটের সমস্ত তথ্য স্বয়ংক্রিয়ভাবে মুছে ফেলা হয়। আমরা কোনো দীর্ঘমেয়াদী রেকর্ড সংরক্ষণ করি না যাতে ভবিষ্যতে কোনো ঝামেলা না হয়।",
        color: "text-amber-500",
        bgColor: "bg-amber-50",
    },
    {
        title: "গোপনীয়তা রক্ষা",
        icon: EyeOff,
        content:
            "আমাদের এজেন্টরা অত্যন্ত পেশাদার এবং তারা আপনার পরিচয় কারো কাছে প্রকাশ করবে না। এমনকি এজেন্টদের কাছেও আপনার পরিচয় একটি কোড নেম হিসেবে থাকে। 'গোপনীয়তা' আমাদের ব্যবসার মূল ভিত্তি।",
        color: "text-indigo-500",
        bgColor: "bg-indigo-50",
    },
    {
        title: "নীতিমালা পরিবর্তন",
        icon: Bell,
        content:
            "আমরা সময়ে সময়ে আমাদের গোপনীয়তা নীতি পরিবর্তন করতে পারি। যেকোনো বড় পরিবর্তনের ক্ষেত্রে আপডেট করে দেওয়া হবে। সেক্ষেত্রে নিয়মিত ওয়েবসাইট চেক করার অনুরোধ রইল।",
        color: "text-slate-500",
        bgColor: "bg-slate-100",
    },
];

export default function PrivacyContent() {
    return (
        <div className="pb-20 md:pb-32">
            <PrivacyHero />

            {/* Content Section */}
            <section className="max-w-5xl mx-auto px-4 md:px-6 relative z-10 mt-10 md:mt-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {sections.map((section, index) => (
                        <PrivacyCard
                            key={index}
                            section={section}
                            index={index}
                        />
                    ))}
                </div>
            </section>

            {/* Bottom Note */}
            <BottomNote />
        </div>
    );
}
