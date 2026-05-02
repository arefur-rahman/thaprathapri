import { StickyBanner } from "@/components/ui/sticky-banner";
import Footer from "@/global/Footer";
import ScrollToTop from "@/global/ScrollToTop";
import TopNav from "@/global/TopNav";
import { constructMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { Anek_Bangla } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const anekBangla = Anek_Bangla({
    subsets: ["bengali", "latin"],
    variable: "--font-bengali",
    display: "swap",
});

export const metadata = constructMetadata();

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={cn(
                "h-full",
                "antialiased",
                anekBangla.variable,
                "font-sans",
            )}
        >
            <body className="min-h-full flex flex-col font-sans w-[94%] md:w-11/12 mx-auto">
                <StickyBanner className="bg-transparent px-2 md:px-8">
                    <div className="w-full">
                        <TopNav />
                    </div>
                </StickyBanner>
                {children}
                <Toaster position="top-right" richColors />
                <Footer />
                <ScrollToTop />
            </body>
        </html>
    );
}
