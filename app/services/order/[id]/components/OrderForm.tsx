"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Info, Phone, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

const OrderForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) =>
            setTimeout(resolve, Math.random() * 1850 - 450),
        );

        toast.success(
            "অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।",
        );
        setIsSubmitting(false);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40"
        >
            <h2 className="text-3xl font-black text-slate-900 mb-8 font-heading">
                অর্ডার তথ্য দিন
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1 flex items-center">
                        <User size={14} className="mr-2" /> আপনার নাম
                    </label>
                    <input
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        type="text"
                        placeholder="ছাতা উদ্দিন"
                        className="w-full h-14 px-6 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-rose-500 transition-all font-medium"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1 flex items-center">
                        <Phone size={14} className="mr-2 text-rose-500" /> ফোন
                        নম্বর (হোয়াটসঅ্যাপ)
                    </label>
                    <input
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="tel"
                        placeholder="01XXXXXXXXX"
                        className="w-full h-14 px-6 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-rose-500 transition-all font-medium"
                    />
                </div>

                <div className="flex items-start gap-3 p-5 bg-rose-50/50 rounded-2xl border border-rose-100/50">
                    <Info size={18} className="text-rose-500 mt-0.5 shrink-0" />
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                        টার্গেট ইনফরমেশন এবং পরবর্তী পদক্ষেপের জন্য আপনার সাথে
                        অতিসত্বর যোগাযোগ করা হবে।
                    </p>
                </div>

                <Button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full h-16 rounded-2xl bg-slate-900 hover:bg-black text-white font-bold text-lg shadow-xl hover:shadow-slate-200 transition-all group cursor-pointer"
                >
                    {isSubmitting ? "প্রসেসিং..." : "অর্ডার কনফার্ম করুন"}
                    {!isSubmitting && (
                        <ArrowLeft
                            size={20}
                            className="ml-2 rotate-180 group-hover:translate-x-1 transition-transform"
                        />
                    )}
                </Button>

                <p className="text-center text-xs text-slate-400 font-medium mt-6">
                    অর্ডার করার মাধ্যমে আপনি আমাদের{" "}
                    <Link
                        href="/terms"
                        className="text-rose-500 hover:underline"
                    >
                        শর্তাবলী
                    </Link>{" "}
                    সাথে একমত পোষণ করছেন।
                </p>
            </form>
        </motion.div>
    );
};

export default OrderForm;
