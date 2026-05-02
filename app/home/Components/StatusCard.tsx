"use client";

import { Globe, ShieldCheck, Zap } from "lucide-react";

const StatusCard = () => {
    const statusData = [
        {
            icon: ShieldCheck,
            title: "১০০% গোপনীয়তা",
            description: "আপনার এবং এজেন্টের তথ্য সম্পূর্ণ গোপন থাকবে।",
            bgClass: "bg-indigo-50",
            textClass: "text-indigo-600",
            hoverBg: "group-hover:bg-indigo-600",
            hoverText: "group-hover:text-indigo-600",
        },
        {
            icon: Zap,
            title: "দ্রুত ডেলিভারি",
            description:
                "অর্ডার করার সর্বোচ্চ ২৪ ঘণ্টার মধ্যে আমাদের এজেন্ট কাজ শুরু করবে।",
            bgClass: "bg-orange-50",
            textClass: "text-orange-600",
            hoverBg: "group-hover:bg-orange-600",
            hoverText: "group-hover:text-orange-600",
        },
        {
            icon: Globe,
            title: "সারাদেশে এজেন্ট",
            description:
                "বাংলাদেশের যেকোনো প্রান্ত থেকে আমাদের সেবা নিতে পারবেন।",
            bgClass: "bg-emerald-50",
            textClass: "text-emerald-600",
            hoverBg: "group-hover:bg-emerald-600",
            hoverText: "group-hover:text-emerald-600",
        },
    ];

    return (
        <div className="grid grid-cols-3 gap-4 md:gap-8 mt-10 md:mt-20">
            {statusData.map((item, index) => (
                <div
                    key={index}
                    className="flex flex-col items-center p-1 md:p-4 space-y-2 transition-all border border-transparent hover:border-slate-100 hover:shadow-xl hover:shadow-slate-100 rounded-3xl group"
                >
                    <div
                        className={`p-3 rounded-2xl ${item.bgClass} ${item.textClass} ${item.hoverBg} group-hover:text-white transition-colors`}
                    >
                        <item.icon className="size-4 md:size-7" />
                    </div>
                    <h3
                        className={`text-base md:text-xl font-bold text-slate-900 ${item.hoverText} transition-colors`}
                    >
                        {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500">
                        {item.description}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default StatusCard;
