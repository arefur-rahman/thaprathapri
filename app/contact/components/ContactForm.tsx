"use client";

import React from "react";

interface ContactFormProps {
    formData: {
        name: string;
        phone: string;
        subject: string;
        message: string;
    };
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    onSubmit: (e: React.FormEvent) => void;
}

const ContactForm = ({ formData, onChange, onSubmit }: ContactFormProps) => {
    return (
        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100">
            <form onSubmit={onSubmit} className="space-y-6">
                <div>
                    <label className="block text-slate-700 font-bold mb-2 ml-1">
                        আপনার নাম
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={onChange}
                        placeholder="ছদ্মনাম ব্যবহার করতে পারেন"
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all font-medium"
                        required
                    />
                </div>

                <div>
                    <label className="block text-slate-700 font-bold mb-2 ml-1">
                        ফোন নম্বর
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={onChange}
                        placeholder="সচল নম্বর দিন"
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all font-medium"
                        required
                    />
                </div>

                <div>
                    <label className="block text-slate-700 font-bold mb-2 ml-1">
                        বিষয়ের ধরণ
                    </label>
                    <select
                        name="subject"
                        value={formData.subject}
                        onChange={onChange}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all font-medium appearance-none"
                        required
                    >
                        <option value="">নির্বাচন করুন</option>
                        <option value="money">টাকা উদ্ধার</option>
                        <option value="revenge">প্রতিশোধ</option>
                        <option value="family">পারিবারিক সমস্যা</option>
                        <option value="warning">সতর্কবার্তা পাঠানো</option>
                        <option value="other">অন্যান্য</option>
                    </select>
                </div>

                <div>
                    <label className="block text-slate-700 font-bold mb-2 ml-1">
                        সমস্যার বিস্তারিত
                    </label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={onChange}
                        placeholder="আপনার সমস্যার কথা সংক্ষেপে লিখুন..."
                        rows={4}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all font-medium resize-none"
                        required
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="w-full py-5 bg-linear-to-r from-rose-500 to-orange-500 text-white font-black text-lg rounded-2xl shadow-xl shadow-rose-200 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
                >
                    বার্তা পাঠান
                </button>

                <p className="text-center text-slate-400 text-sm font-medium">
                    * আপনার তথ্য পাঠানোর সাথে সাথে আমাদের এনক্রিপ্টেড ডাটাবেজে জমা হবে।
                </p>
            </form>
        </div>
    );
};

export default ContactForm;
