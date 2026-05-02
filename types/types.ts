import { LucideIcon } from "lucide-react";

export type NavLink = {
    children: React.ReactNode;
    href: string;
    className?: string;
};

export type BaseService = {
    title: string;
    description: string;
    gradient: string;
    icon?: string;
};

export type ServiceProps = BaseService;

export type ServiceItem = BaseService & {
    id: string;
    actualPrice: number;
    discountPrice: number;
    category: string;
};

// lib/en2bn.ts
export type DigitMap = Record<string, string>;
export type TranslationInput = string | number;

export type PrivacyCardProps = {
    section: {
        title: string;
        icon: LucideIcon;
        content: string;
        color: string;
        bgColor: string;
    };
    index: number;
};

export type SectionHeader = {
    title: string;
    subTitle?: string;
};
