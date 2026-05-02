"use client";

import {
    AlertTriangle,
    CreditCard,
    Scale,
    UserCheck,
    UserPlus,
    Users,
} from "lucide-react";
import TermsBottomNote from "./components/TermsBottomNote";
import TermsCard from "./components/TermsCard";
import TermsHero from "./components/TermsHero";

const sections = [
    {
        title: "সেবার শর্তাবলী",
        icon: Scale,
        content:
            "আমাদের ওয়েবসাইট ব্যবহার করার মানে হলো আপনি আমাদের সমস্ত শর্তাবলীর সাথে একমত। যদি আপনি একমত না হন, তবে দয়া করে আমাদের পরিষেবা ব্যবহার থেকে বিরত থাকুন।",
        color: "text-amber-500",
        bgColor: "bg-amber-50",
    },
    {
        title: "এজেন্টদের ভূমিকা",
        icon: Users,
        content:
            "আমরা ক্লায়েন্টএর প্রয়োজন অনুসারে চড়/থাপ্পড় বা লাথি/ঘুষি থেকে একেবারে রাস্তা পরিষ্কার পর্যন্ত করে থাকি এবং সেই অনুযায়ী পেমেন্ট নিয়ে থাকি। এক্ষেত্রে কোনরকম আইনি জটিলতার বিষয়ে 'থাপড়াথাপড়ি' কর্তৃপক্ষ দায়ভার গ্রহণ করবে না কারণ আপনি জেনে বুঝেই আমাদের এজেন্ট ভাড়া করছেন।",
        color: "text-orange-500",
        bgColor: "bg-orange-50",
    },
    {
        title: "পেমেন্ট পলিসি",
        icon: CreditCard,
        content:
            "আমাদের পরিষেবার জন্য অগ্রিম পেমেন্ট বাধ্যতামূলক। কাজ শুরু করার পর কোনো প্রকার রিফান্ড প্রদান করা হবে না। কাজের জটিলতা অনুযায়ী পেমেন্টের পরিমাণ পরিবর্তিত হতে পারে।",
        color: "text-rose-500",
        bgColor: "bg-rose-50",
    },
    {
        title: "ব্যবহারকারীর দায়িত্ব",
        icon: UserCheck,
        content:
            "ব্যবহারকারীকে টার্গেটের সঠিক তথ্য (নাম, অবস্থান, ছবি) প্রদান করতে হবে। ভুল তথ্যের কারণে অপারেশন ব্যর্থ হলে তার দায়ভার ব্যবহারকারীর।",
        color: "text-blue-500",
        bgColor: "bg-blue-50",
    },
    {
        title: "আইনি সতর্কতা",
        icon: AlertTriangle,
        content:
            "আমাদের পরিষেবা ব্যবহারের ফলে উদ্ভূত কোনো আইনি জটিলতার জন্য 'থাপড়াথাপড়ি' কর্তৃপক্ষ দায়ী থাকবে না। ব্যবহারকারী নিজ দায়িত্বে এই পরিষেবা গ্রহণ করছেন।",
        color: "text-red-500",
        bgColor: "bg-red-50",
    },
    {
        title: "বয়সসীমা",
        icon: UserPlus,
        content:
            "এই পরিষেবাটি শুধুমাত্র ১৮ বছর বা তার বেশি বয়সীদের জন্য। ১৮ বছরের কম কেউ এই সাইট ব্যবহার বা অর্ডার করতে পারবে না।",
        color: "text-indigo-500",
        bgColor: "bg-indigo-50",
    },
];

export default function TermsContent() {
    return (
        <div className="pb-20 md:pb-32">
            <TermsHero />
            <section className="max-w-5xl mx-auto px-4 md:px-6 relative z-10 mt-10 md:mt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {sections.map((section, index) => (
                        <TermsCard
                            key={index}
                            section={section}
                            index={index}
                        />
                    ))}
                </div>
            </section>
            <TermsBottomNote />
        </div>
    );
}
