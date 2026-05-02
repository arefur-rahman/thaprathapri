"use client";

import { BaseService } from "@/types/types";

const AboutCard = ({ service }: { service: BaseService }) => {
    return (
        <div className="group relative bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-100 md:border-slate-200 shadow-xs hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <div
                className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-bl-full`}
            />

            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 md:mb-4 font-heading">
                {service.title}
            </h3>

            <p className="text-sm md:text-base text-slate-500 md:text-slate-600 leading-relaxed font-medium">
                {service.description}
            </p>
        </div>
    );
};

export default AboutCard;
