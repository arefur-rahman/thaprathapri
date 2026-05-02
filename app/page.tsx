"use client";

import Hero from "./home/Hero";
import Newsletter from "./home/Components/Newsletter";

export default function Home() {
    return (
        <main className="p-2 md:p-8">
            <Hero />
            <Newsletter />
        </main>
    );
}
