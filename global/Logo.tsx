"use client";

import Link from "next/link";

const Logo = () => {
    return (
        <Link href={"/"}>
            <h1 className="relative w-max select-none ml-5 md:ml-0">
                <span className="text-3xl md:text-5xl absolute -top-4 -left-6 md:-top-6 md:-left-8 -rotate-12">
                    👊
                </span>
                <span className="inline-block text-2xl md:text-4xl font-black -rotate-6 hover:rotate-0 transition-all duration-300 text-transparent bg-clip-text bg-linear-to-r from-rose-600 to-orange-500">
                    থাপড়াথাপড়ি
                </span>
                <span className="text-3xl md:text-5xl absolute -bottom-2 -right-6 md:-bottom-4 md:-right-8 rotate-12">
                    👋
                </span>
            </h1>
        </Link>
    );
};

export default Logo;
