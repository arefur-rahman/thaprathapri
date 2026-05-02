"use client";

import {
    Cookie,
    ExternalLink,
    PieChart,
    RefreshCw,
    Settings,
    ShieldCheck,
} from "lucide-react";
import CookieBottomNote from "./components/CookieBottomNote";
import CookieCard from "./components/CookieCard";
import CookieHero from "./components/CookieHero";

const sections = [
    {
        title: "কুকি কী?",
        icon: Cookie,
        content:
            "কুকি মানে বিস্কুট ইয়ে থুরি কুকি মূলত একটি ছোট টেক্সট ফাইল যা আপনার ব্রাউজারে সংরক্ষিত হয় যখন আপনি কোনো ওয়েবসাইট ভিজিট করেন। এটি ওয়েবসাইটকে আপনার পছন্দ এবং অ্যাকশন মনে রাখতে সাহায্য করে।",
        color: "text-emerald-500",
        bgColor: "bg-emerald-50",
    },
    {
        title: "কেন ব্যবহার করি?",
        icon: Settings,
        content:
            "আমরা কুকি ব্যবহার করি সাইটের পারফরম্যান্স উন্নত করতে, ব্যবহারকারীর অভিজ্ঞতা সহজ করতে এবং আমাদের ট্রাফিক বিশ্লেষণ করতে যাতে আমরা আরও উন্নত সেবা দিতে পারি।",
        color: "text-teal-500",
        bgColor: "bg-teal-50",
    },
    {
        title: "প্রয়োজনীয় কুকি",
        icon: ShieldCheck,
        content:
            "এই কুকিগুলো সাইটের মূল কার্যকারিতার জন্য অপরিহার্য। এগুলো ছাড়া সাইটটি সঠিকভাবে কাজ করবে না (যেমন: সিকিউরিটি এবং সেশন ম্যানেজমেন্ট)।",
        color: "text-blue-500",
        bgColor: "bg-blue-50",
    },
    {
        title: "অ্যানালিটিক্স কুকি",
        icon: PieChart,
        content:
            "আমরা থার্ড-পার্টি অ্যানালিটিক্স ব্যবহার করি এটা বুঝতে যে ভিজিটররা কীভাবে সাইট ব্যবহার করছেন। এতে আমরা বুঝতে পারি কোন পেজগুলো বেশি জনপ্রিয়।",
        color: "text-indigo-500",
        bgColor: "bg-indigo-50",
    },
    {
        title: "কুকি নিয়ন্ত্রণ",
        icon: ExternalLink,
        content:
            "আপনি আপনার ব্রাউজার সেটিংস থেকে যেকোনো সময় কুকি ব্লক বা ডিলিট করতে পারেন। তবে এতে সাইটের কিছু ফিচার কাজ নাও করতে পারে।",
        color: "text-amber-500",
        bgColor: "bg-amber-50",
    },
    {
        title: "নীতিমালা আপডেট",
        icon: RefreshCw,
        content:
            "আমরা প্রয়োজনে এই কুকি পলিসি আপডেট করতে পারি। যেকোনো পরিবর্তনের ক্ষেত্রে আমরা সাইটের মাধ্যমে জানিয়ে দেব।",
        color: "text-rose-500",
        bgColor: "bg-rose-50",
    },
];

export default function CookieContent() {
    return (
        <div className="pb-20 md:pb-32">
            <CookieHero />
            <section className="max-w-5xl mx-auto px-4 md:px-6 relative z-10 mt-10 md:mt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {sections.map((section, index) => (
                        <CookieCard
                            key={index}
                            section={section}
                            index={index}
                        />
                    ))}
                </div>
            </section>
            <CookieBottomNote />
        </div>
    );
}
