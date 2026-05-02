"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const RentUs = () => {
    return (
        <div className="flex flex-row items-center justify-center gap-4">
            <Link href={"/services"}>
                <Button
                    size="lg"
                    className="h-12 md:h-14 md:px-8 px-4 text-sm md:text-lg font-bold group bg-linear-to-r from-rose-600 to-orange-600 hover:from-rose-700 hover:to-orange-700 border-none shadow-lg shadow-rose-200 cursor-pointer"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                    </span>
                    এজেন্ট হায়ার করুন
                    <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
            </Link>
            <Link href={"/about"}>
                <Button
                    variant="outline"
                    size="lg"
                    className="h-12 md:h-14 md:px-8 px-4 text-sm md:text-lg font-bold cursor-pointer"
                >
                    বিস্তারিত জানুন
                </Button>
            </Link>
        </div>
    );
};

export default RentUs;
