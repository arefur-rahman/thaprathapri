"use client";

const Hero = () => {
    return (
        <section className="relative mt-6 py-16 md:py-32 overflow-hidden bg-slate-950 rounded-3xl md:rounded-[3rem]">
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-rose-500 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-blue-500 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-4 md:px-6 text-center">
                <h1 className="text-3xl md:text-7xl font-black text-white mb-6 tracking-tight font-heading leading-tight">
                    আমরা কী করি?{" "}
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-400 to-orange-400">
                        পরিষ্কার ধারণা
                    </span>
                </h1>
                <p className="text-base md:text-xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed px-2 md:px-0">
                    আমরা সাধারণ কোনো এজেন্সি নই। আমরা সেই সব সমস্যার সমাধান করি
                    যা সাধারণ ভাবে ব্যক্তিগতভাবে সমাধান করা অসম্ভব। আপনার
                    ব্যক্তিগত বা পেশাগত জীবনে যারা বা যেসব উদ্ভত জিনিস বাধা হয়ে
                    দাঁড়িয়েছে, তাদের সরাতে আমরা আপনার গোপন হাতিয়ার।
                </p>
            </div>
        </section>
    );
};

export default Hero;
