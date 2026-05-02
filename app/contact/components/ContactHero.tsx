"use client";

const ContactHero = () => {
    return (
        <section className="relative mt-6 py-16 md:py-32 overflow-hidden bg-slate-950 rounded-3xl md:rounded-[3rem]">
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 -right-1/4 w-1/2 h-1/2 bg-rose-500 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 -left-1/4 w-1/2 h-1/2 bg-blue-500 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-4 md:px-6 text-center">
                <h1 className="text-3xl md:text-7xl font-black text-white mb-6 tracking-tight font-heading leading-tight">
                    আমাদের সাথে{" "}
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-400 to-orange-400">
                        যোগাযোগ করুন
                    </span>
                </h1>
                <p className="text-base md:text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed px-2 md:px-0">
                    আপনার সমস্যাটি খুলে বলুন। আমরা আপনার হয়ে সেই সব কাজ করে দিয়
                    যা অন্য কেউ করার সাহস পায় না। আপনার পরিচয় এবং তথ্য আমাদের
                    কাছে আমানত।
                </p>
            </div>
        </section>
    );
};

export default ContactHero;
