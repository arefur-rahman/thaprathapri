"use client";

import React, { useState } from "react";
import ContactHero from "./components/ContactHero";
import ContactInfo from "./components/ContactInfo";
import ContactForm from "./components/ContactForm";

const ContactContent = () => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        subject: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        alert("আপনার বার্তাটি পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।");
    };

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <main className="min-h-screen bg-white pb-20 md:pb-32">
            <ContactHero />

            <section className="py-16 md:py-24 bg-slate-50/50 rounded-3xl md:rounded-[4rem] my-10 md:my-20">
                <div className="max-w-6xl mx-auto px-4 md:px-6">
                    <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-start">
                        <ContactInfo />
                        <ContactForm
                            formData={formData}
                            onChange={handleChange}
                            onSubmit={handleSubmit}
                        />
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ContactContent;
