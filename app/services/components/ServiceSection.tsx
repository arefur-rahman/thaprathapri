"use client";

import React from "react";
import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";
import { ServiceItem } from "@/types/types";

interface ServiceSectionProps {
    title: string;
    services: ServiceItem[];
}

const ServiceSection = ({ title, services }: ServiceSectionProps) => {
    return (
        <div className="max-w-5xl mx-auto">
            <h2 className="font-heading font-black text-3xl text-center py-5 text-slate-900 mb-8">
                {title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center justify-center">
                {services.map((service, index) => (
                    <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.5,
                            delay: index * 0.1,
                        }}
                    >
                        <ServiceCard service={service} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ServiceSection;