"use client";

import { cn } from "@/lib/utils";
import type { NavLink as NavLinkType } from "@/types/types";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ children, href, className }: NavLinkType) => {
    const pathName = usePathname();
    const isActive = href === pathName;

    return (
        <Link
            href={href}
            className={cn(
                "font-bold transition-all duration-200",
                isActive
                    ? "text-rose-600 cursor-default"
                    : "text-slate-500 hover:text-rose-500",
                className,
            )}
        >
            {children}
        </Link>
    );
};

export default NavLink;
