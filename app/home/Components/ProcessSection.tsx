import SectionHeader from "@/global/SectionHeader";
import { CheckCircle2, CreditCard, Target } from "lucide-react";
import ProcessStep from "./ProcessStep";

const ProcessSection = () => {
    const steps = [
        {
            icon: Target,
            title: "লক্ষ্য নির্ধারণ করুন",
            description:
                "যাকে থাপ্পড় বা লাথি দিতে চান তার নাম ও অবস্থান আমাদের জানান।",
            color: "text-rose-600",
            bg: "bg-rose-50",
        },
        {
            icon: CreditCard,
            title: "পেমেন্ট সম্পন্ন করুন",
            description:
                "বিকাশ বা নগদের মাধ্যমে পেমেন্ট করে অর্ডার কনফার্ম করুন।",
            color: "text-orange-600",
            bg: "bg-orange-50",
        },
        {
            icon: CheckCircle2,
            title: "ডেলিভারি বুঝে নিন",
            description:
                "আমাদের এজেন্ট কাজ শেষ করার পর আপনাকে ভিডিও প্রুফ পাঠিয়ে দেবে।",
            color: "text-emerald-600",
            bg: "bg-emerald-50",
        },
    ];

    return (
        <section className="py-14 md:py-20">
            <SectionHeader title="আমরা কিভাবে কাজ করি?" />
            <div className="relative space-y-20">
                {/* Central Tracing Beam */}
                <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-linear-to-b from-rose-500/20 via-orange-500/50 to-emerald-500/20 -translate-x-1/2 hidden md:block" />
                {steps.map((step, index) => (
                    <ProcessStep key={index} step={step} index={index} />
                ))}
            </div>
        </section>
    );
};

export default ProcessSection;
