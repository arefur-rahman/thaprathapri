"use client";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import Logo from "./Logo";
import NavLink from "./NavLink";

const TopNav = () => {
    const navLinks = [
        {
            label: "হোম",
            href: "/",
        },
        {
            label: "আমাদের সম্পর্কে",
            href: "/about",
        },
        {
            label: "সেবাসমূহ",
            href: "/services",
        },
        {
            label: "যোগাযোগ",
            href: "/contact",
        },
        {
            label: "প্রাইভেসি পলিসি",
            href: "/privacy",
        },
    ];

    return (
        <header className="flex justify-between items-center py-4">
            <Logo />
            {/* desktop nav bar  */}
            <div className="hidden md:flex gap-x-6">
                {navLinks.map((link, id) => (
                    <NavLink key={id} href={link.href} className="text-2xl">
                        {link.label}
                    </NavLink>
                ))}
            </div>

            {/* mobile nav bar  */}
            <div className="md:hidden flex items-center">
                <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                        <button className="flex items-center justify-center p-2 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all cursor-pointer outline-hidden">
                            <Menu size={24} />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        align="end"
                        className="w-56 mt-2 p-2 rounded-2xl border-slate-100 shadow-2xl shadow-slate-200/50"
                    >
                        {navLinks.map((link, id) => (
                            <DropdownMenuItem key={id} asChild>
                                <NavLink
                                    href={link.href}
                                    className="w-full h-12 flex items-center px-4 rounded-xl text-lg hover:bg-rose-50"
                                >
                                    {link.label}
                                </NavLink>
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
};

export default TopNav;
