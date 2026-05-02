"use client";

import { ServiceItem } from "@/types/types";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import OrderForm from "./components/OrderForm";
import ServiceSummary from "./components/ServiceSummary";

const OrderContent = ({ service }: { service: ServiceItem }) => {
    return (
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-12">
            <Link
                href="/services"
                className="inline-flex items-center text-slate-500 hover:text-slate-900 mb-6 md:mb-8 transition-colors font-bold text-sm md:text-base"
            >
                <ArrowLeft size={18} className="mr-2" />
                ফিরে যান
            </Link>

            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
                <ServiceSummary service={service} />
                <OrderForm />
            </div>
        </div>
    );
};

export default OrderContent;
