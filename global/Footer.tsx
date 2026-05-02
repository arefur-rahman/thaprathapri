"use client";

import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";

const Footer = () => {
    const footLinks = [
        {
            label: "আমাদের সম্পর্কে",
            path: "/about",
        },
        {
            label: "যোগাযোগ",
            path: "/contact",
        },

        {
            label: "আমাদের সেবা সমূহ",
            path: "/services",
        },

        {
            label: "প্রাইভেসি পলিসি",
            path: "/privacy",
        },
        {
            label: "টার্মস অ্যান্ড কন্ডিশনস",
            path: "/terms",
        },
    ];

    return (
        <footer className="mt-16 md:mt-32 border-t border-slate-100 pt-12 md:pt-20 pb-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-16">
                    <div className="col-span-1 sm:col-span-2 lg:col-span-2">
                        <Logo />
                        <p className="mt-6 text-sm md:text-base text-slate-500 max-w-sm leading-relaxed font-medium">
                            থাপড়াথাপড়ি: আপনার ব্যক্তিগত সমস্যার তাৎক্ষণিক
                            সমাধান। আমরা বিশ্বাস করি সমাজে শান্তি ও
                            সৌহার্দ্যপূর্ণ আচরন অপরিহার্য। কিন্তু সেই শান্তি
                            বজায় রাখার জন্য মাঝে মাঝে চিটার বাটপারদের একটু আদর
                            যত্ন প্রয়োজন।
                        </p>
                        <div className="flex gap-3 mt-8">
                            {[
                                {
                                    icon: (
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="w-5 h-5"
                                        >
                                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                        </svg>
                                    ),
                                    label: "Facebook",
                                },
                                {
                                    icon: (
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="w-5 h-5"
                                        >
                                            <rect
                                                x="2"
                                                y="2"
                                                width="20"
                                                height="20"
                                                rx="5"
                                                ry="5"
                                            />
                                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                            <line
                                                x1="17.5"
                                                y1="6.5"
                                                x2="17.51"
                                                y2="6.5"
                                            />
                                        </svg>
                                    ),
                                    label: "Instagram",
                                },
                                {
                                    icon: (
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="w-5 h-5"
                                        >
                                            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                                        </svg>
                                    ),
                                    label: "Twitter",
                                },
                            ].map((social, i) => (
                                <Link
                                    key={i}
                                    href="#"
                                    className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all shadow-sm hover:shadow-md"
                                    aria-label={social.label}
                                >
                                    {social.icon}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="lg:pl-8">
                        <h4 className="text-lg font-bold text-slate-900 mb-6 font-heading">
                            লিঙ্কসমূহ
                        </h4>
                        <ul className="space-y-4">
                            {footLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.path}
                                        className="text-sm md:text-base text-slate-500 hover:text-rose-600 transition-colors font-medium"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:pl-8">
                        <h4 className="text-lg font-bold text-slate-900 mb-6 font-heading">
                            যোগাযোগ
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-sm md:text-base text-slate-500 font-medium">
                                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                                    <Phone
                                        size={16}
                                        className="text-orange-500"
                                    />
                                </div>
                                +৮৮০ ১২৩৪ ৫৬৭৮৯০
                            </li>
                            <li className="flex items-center gap-3 text-sm md:text-base text-slate-500 font-medium">
                                <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center shrink-0">
                                    <Mail size={16} className="text-rose-500" />
                                </div>
                                hello@thaprathapri.com
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-400 text-xs md:text-sm font-medium order-2 md:order-1">
                        © ২০২৬ থাপড়াথাপড়ি। সকল স্বত্ব সংরক্ষিত।
                    </p>
                    <div className="flex gap-6 order-1 md:order-2">
                        <Link
                            href="/privacy"
                            className="text-xs text-slate-400 hover:text-slate-600 font-medium"
                        >
                            সোর্স কোড
                        </Link>
                        <Link
                            href="/privacy"
                            className="text-xs text-slate-400 hover:text-slate-600 font-medium"
                        >
                            প্রাইভেসি পলিসি
                        </Link>
                        <Link
                            href="/terms"
                            className="text-xs text-slate-400 hover:text-slate-600 font-medium"
                        >
                            টার্মস অ্যান্ড কন্ডিশনস
                        </Link>
                        <Link
                            href="/cookie-policy"
                            className="text-xs text-slate-400 hover:text-slate-600 font-medium"
                        >
                            কুকি পলিসি
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
