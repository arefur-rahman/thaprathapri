"use client";

const ContactInfo = () => {
    return (
        <div className="space-y-8 md:space-y-12">
            <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 font-heading leading-tight">
                    নিরাপদ ও গোপন যোগাযোগ
                </h2>
                <p className="text-base md:text-xl text-slate-500 leading-relaxed font-medium px-2 md:px-0">
                    আমরা সাধারণ কল বা মেসেজের চেয়ে ইন-পারসন বা এনক্রিপ্টেড চ্যানেলে
                    কথা বলতে পছন্দ করি। তবে প্রাথমিকভাবে নিচে আপনার তথ্য দিয়ে রাখতে
                    পারেন।
                </p>
            </div>

            <div className="space-y-4 md:space-y-6">
                <div className="flex items-center p-4 md:p-6 bg-white rounded-2xl md:rounded-3xl border border-slate-100 md:border-slate-200 shadow-xs hover:shadow-md transition-shadow">
                    <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 bg-emerald-50 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl mr-4 md:mr-6">
                        💬
                    </div>
                    <div>
                        <h4 className="text-lg md:text-xl font-bold text-slate-900">
                            WhatsApp / Telegram
                        </h4>
                        <p className="text-sm md:text-base text-slate-500 font-medium">+৮৮০ ১৭XX-XXXXXX</p>
                    </div>
                </div>

                <div className="flex items-center p-4 md:p-6 bg-white rounded-2xl md:rounded-3xl border border-slate-100 md:border-slate-200 shadow-xs hover:shadow-md transition-shadow">
                    <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 bg-rose-50 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl mr-4 md:mr-6">
                        📍
                    </div>
                    <div>
                        <h4 className="text-lg md:text-xl font-bold text-slate-900">
                            গোপন আস্তানা
                        </h4>
                        <p className="text-sm md:text-base text-slate-500 font-medium">
                            নাইক্ষ্যাংছড়ি, উত্তরা, সিলেট <br className="hidden md:block" /> (সরাসরি দেখা করতে
                            অ্যাপয়েন্টমেন্ট নিন)
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-8 bg-linear-to-br from-slate-900 to-slate-800 rounded-3xl text-white">
                <h4 className="text-xl font-bold mb-4">একটি বিশেষ বার্তা:</h4>
                <p className="text-slate-300 leading-relaxed">
                    আমরা কোনো অগ্রিম টাকা নেই না যতক্ষণ না আমরা নিশ্চিত হই যে আপনার
                    কাজটি আমাদের দ্বারা করা সম্ভব। তবে কাজের ধরণ অনুযায়ী আমাদের টিম
                    আপনার সাথে ঝুঁকি এবং খরচ নিয়ে বিস্তারিত আলোচনা করবে।
                </p>
            </div>
        </div>
    );
};

export default ContactInfo;
