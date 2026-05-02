import { ServiceItem } from "@/types/types";

export const services: ServiceItem[] = [
    {
        id: "1",
        title: "থাপ্পড়",
        actualPrice: 170,
        discountPrice: 150,
        category: "basic",
        description:
            "নববধূর মতো গাল লাল করার মতো একটি অতি সাধারণ একটি পরিষেবা।",
        gradient: "from-amber-400 to-orange-500",
    },
    {
        id: "2",
        title: "কিল/ঘুষি",
        actualPrice: 200,
        discountPrice: 180,
        category: "basic",
        description:
            "টার্গেটএর চাঁদমুখখানার মানচিত্র পরিবর্তন, পরিমার্জন কিংবা পরিবর্ধন করার জন্য সাধিত একটি সামান্য কার্য।",
        gradient: "from-rose-500 to-red-600",
    },
    {
        id: "3",
        title: "লাথি",
        actualPrice: 380,
        discountPrice: 300,
        category: "standard",
        description: "টার্গেটকে বিশেষ ভাবে দুর্বল করতে চাইলে এটা নিতে পারেন।",
        gradient: "from-slate-800 to-slate-900",
    },
    {
        id: "4",
        title: "সতর্কতা প্রদান",
        actualPrice: 600,
        discountPrice: 550,
        category: "standard",
        description:
            "নিজে কিছু বলতে পারছেন না? ওকে গোপন চিরকুট বা যেকোনো ভাবে তাকে এমনভাবে বলে/শুনিয়ে দেওয়া হবে যে তার কান থেকে কলিজা অবধি শুকিয়ে যাবে।",
        gradient: "from-orange-600 to-red-600",
    },
    {
        id: "5",
        title: "বিয়ের হাটে হাড়ি ভাঙা",
        actualPrice: 1200,
        discountPrice: 1000,
        category: "premium",
        description:
            "আপনার সাথে চিট করা বিএফ/জিএফ এর বিয়ে বাড়িতে গিয়ে সবকিছু এক্সপোজ করে দেওয়া হবে কোনও প্রকার সহিংসতা ছাড়াই।",
        gradient: "from-violet-500 to-fuchsia-600",
    },
    {
        id: "6",
        title: "মাঠে ময়দানে ওপেনে ফাইট দেওয়া",
        actualPrice: 2700,
        discountPrice: 2500,
        category: "premium",
        description:
            "দলীয় বা অন্য যেকোনও ব্যক্তিগত কাজে ফ্রন্টলাইন থেকে ফাইট দেওয়া হয়।",
        gradient: "from-emerald-500 to-teal-700",
    },
    {
        id: "7",
        title: "১৫টার মতো কিল/ঘুষি + গোটা দশেক লাথি (উপর্যুপরি আঘাত)",
        actualPrice: 1850,
        discountPrice: 1500,
        category: "combo",
        description:
            "এটি একটি কম্বো প্যাকেজ যেটায় একসাথে ২টি প্যাকেজএর সুবিধা সুলভ মূল্যে পাওয়া যাবে।",
        gradient: "from-blue-600 to-indigo-700",
    },
    {
        id: "8",
        title: "ফাইট দেওয়া + দরকারে খালাস",
        actualPrice: 3950,
        discountPrice: 3500,
        category: "combo",
        description:
            "দরকারি ফাইট দেওয়ার পাশাপাশি সময়মতো খালাস করার কাজও করা হয়।",
        gradient: "from-zinc-900 to-black",
    },
];

export const getServiceById = (id: string) => {
    return services.find((service) => service.id === id);
};
